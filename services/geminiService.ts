import { GoogleGenAI } from "@google/genai";

// Initialize the client. API_KEY is expected to be in the environment.
const apiKey = process.env.API_KEY;
const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

// Cache setup
const memoryCache = new Map<string, string>();
const STORAGE_PREFIX = 'maitri_img_v1_';
let isQuotaExceeded = false; // Circuit breaker

// Simple string hash for cache keys
const getHash = (str: string) => {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash = hash & hash;
  }
  return Math.abs(hash).toString(16);
};

// Queue system to prevent 429 Rate Limit errors
class RequestQueue {
  private queue: Array<() => Promise<void>> = [];
  private processing = false;
  private delay = 2000; // 2 seconds between requests

  enqueue(task: () => Promise<void>) {
    this.queue.push(task);
    this.process();
  }

  async process() {
    if (this.processing || this.queue.length === 0) return;
    if (isQuotaExceeded) {
      // Clear queue if quota exceeded to prevent further spam
      this.queue = [];
      return;
    }

    this.processing = true;
    const task = this.queue.shift();
    
    if (task) {
      try {
        await task();
      } catch (e) {
        console.error("Queue processing error", e);
      }
      
      // Wait before processing next item
      if (!isQuotaExceeded) {
         await new Promise(resolve => setTimeout(resolve, this.delay));
      }
      
      this.processing = false;
      this.process();
    }
  }
}

const requestQueue = new RequestQueue();

export const generateMaitriImage = async (prompt: string): Promise<string | null> => {
  if (!ai || isQuotaExceeded) {
    if (isQuotaExceeded) console.warn("Quota exceeded previously, skipping generation.");
    return null;
  }

  // 1. Check Memory Cache
  if (memoryCache.has(prompt)) {
    return memoryCache.get(prompt) || null;
  }

  // 2. Check Local Storage Cache
  const cacheKey = STORAGE_PREFIX + getHash(prompt);
  try {
    const cached = localStorage.getItem(cacheKey);
    if (cached) {
      memoryCache.set(prompt, cached);
      return cached;
    }
  } catch (e) {
    // Ignore storage errors
  }

  // 3. Enqueue Request
  return new Promise((resolve) => {
    requestQueue.enqueue(async () => {
      // Double check inside the queue
      if (isQuotaExceeded) {
        resolve(null);
        return;
      }

      try {
        const model = 'gemini-2.5-flash-image';
        const enhancedPrompt = `
          Create a photorealistic, high-quality image for 'MAITRI Care', an Indian home service brand.
          Context: ${prompt}.
          Style: Warm, natural lighting, professional, dignified, soft sage and earthy tones, Indian urban home setting. 
          Subject: Indian professionals wearing clean sage-green or teal aprons/uniforms where applicable.
          Mood: Trustworthy, calm, respectful. 4k resolution.
        `;

        const response = await ai.models.generateContent({
          model: model,
          contents: {
            parts: [{ text: enhancedPrompt }],
          },
        });

        let imageUrl: string | null = null;
        if (response.candidates?.[0]?.content?.parts) {
          for (const part of response.candidates[0].content.parts) {
            if (part.inlineData && part.inlineData.data) {
              imageUrl = `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
              break;
            }
          }
        }

        if (imageUrl) {
          // Update caches
          memoryCache.set(prompt, imageUrl);
          try {
            localStorage.setItem(cacheKey, imageUrl);
          } catch (e) {
            console.warn("LocalStorage full or disabled.");
          }
          resolve(imageUrl);
        } else {
          resolve(null);
        }
      } catch (error: any) {
        console.error("Gemini Image Generation Error:", error);
        
        // Detect Quota Exceeded (429)
        const errStr = JSON.stringify(error);
        if (errStr.includes("429") || errStr.includes("RESOURCE_EXHAUSTED")) {
            console.warn("Quota exceeded (429). Stopping future requests for this session.");
            isQuotaExceeded = true;
        }
        
        resolve(null);
      }
    });
  });
};
