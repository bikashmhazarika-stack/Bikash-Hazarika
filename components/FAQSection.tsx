import React, { useState } from 'react';
import { Plus, Minus, HelpCircle } from 'lucide-react';

const FAQS = [
  {
    question: "Are the professionals verified?",
    answer: "Yes, absolutely. Every MAITRI professional undergoes a rigorous 3-step background verification process, including identity checks, police verification, and reference checks. We also conduct comprehensive skills assessments."
  },
  {
    question: "How do I pay for the service?",
    answer: "We believe in trust first. You only pay after the service is completed to your satisfaction. We accept UPI, Cash, and major Credit/Debit cards via a secure link sent to your phone."
  },
  {
    question: "What if I am not satisfied with the service?",
    answer: "Your satisfaction is our priority. If you are not happy with the service, please report it within 24 hours. We will arrange a re-service completely free of cost or process a refund depending on the issue."
  },
  {
    question: "Do I need to provide cleaning supplies?",
    answer: "For our Deep Cleaning services, our professionals come fully equipped with industry-grade machines and eco-friendly chemicals. For regular maid services, you may need to provide basic supplies."
  },
  {
    question: "Is there a cancellation fee?",
    answer: "We understand plans change. You can cancel or reschedule for free up to 4 hours before the scheduled time. A small convenience fee may apply for last-minute cancellations."
  }
];

export const FAQSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-accent-100 text-accent-600 mb-4">
             <HelpCircle className="w-6 h-6" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-maitri-900">Frequently Asked Questions</h2>
          <p className="text-gray-600 mt-2">Everything you need to know about our services.</p>
        </div>

        <div className="space-y-4">
          {FAQS.map((faq, index) => (
            <div 
              key={index} 
              className={`border border-gray-200 rounded-2xl transition-all duration-300 ${openIndex === index ? 'bg-maitri-50 border-maitri-200 shadow-sm' : 'bg-white hover:border-maitri-200'}`}
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none"
              >
                <span className={`font-bold text-lg ${openIndex === index ? 'text-maitri-900' : 'text-gray-700'}`}>
                  {faq.question}
                </span>
                <div className={`p-2 rounded-full transition-colors ${openIndex === index ? 'bg-maitri-200 text-maitri-700' : 'bg-gray-100 text-gray-500'}`}>
                  {openIndex === index ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                </div>
              </button>
              
              <div 
                className={`overflow-hidden transition-all duration-300 ease-in-out ${openIndex === index ? 'max-h-48 opacity-100' : 'max-h-0 opacity-0'}`}
              >
                <p className="px-6 pb-6 text-gray-600 leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
