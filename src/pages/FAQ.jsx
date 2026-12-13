import React from 'react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

const FAQ = () => {
  const [ref, , hasIntersected] = useIntersectionObserver();

  const faqs = [
    {
      question: "What is your return policy?",
      answer: "We offer a 30-day return policy on all items. Products must be in original condition with all tags attached."
    },
    {
      question: "Do you offer international shipping?",
      answer: "Yes, we ship worldwide. Shipping costs and delivery times vary by location."
    },
    {
      question: "How do I care for my jewelry?",
      answer: "Store jewelry in a dry place, avoid chemicals and perfumes, and clean gently with a soft cloth."
    },
    {
      question: "Are the gemstones certified?",
      answer: "Yes, all our precious gemstones come with certification from recognized gemological institutes."
    },
    {
      question: "Can I resize my ring?",
      answer: "Most rings can be resized. Contact our customer service for specific product information."
    }
  ];

  return (
    <section ref={ref} className={`py-xxxl transition-all duration-1000 ${
      hasIntersected ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
    }`}>
      <div className="container-luxury max-w-4xl">
        <div className="text-center mb-xxl">
          <h1 className={`text-section-gradient mb-6 transition-all duration-1000 delay-200 ${
            hasIntersected ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}>Frequently Asked Questions</h1>
          <p className="text-lg text-neutral-700 dark:text-neutral-100 max-w-2xl mx-auto leading-relaxed">
            Find answers to common questions about our products and services
          </p>
        </div>

        <div className="space-y-6">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="card-glass p-6 dark:bg-neutral-800 dark:border-neutral-700"
            >
              <h3 className="text-xl font-serif font-medium text-neutral-900 dark:text-neutral-100 mb-4">
                {faq.question}
              </h3>
              <p className="text-neutral-700 dark:text-neutral-300 leading-relaxed">
                {faq.answer}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
