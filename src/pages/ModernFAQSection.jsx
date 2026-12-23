import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

export default function ModernFAQSection() {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      question: "How do I adopt a pet from PawMart?",
      answer: "Browse our Pets & Supplies page, find a pet you'd like to adopt, click 'See Details' to view full information, then click 'Adopt Now' to submit your adoption request. The pet owner will contact you directly to arrange a meet-up.",
    },
    {
      question: "Is there an adoption fee?",
      answer: "Adoption fees vary by listing. Some pets are available for free adoption (marked as Free / ৳0), while others may have a small fee to cover vaccination, spaying/neutering, or other care costs. The price is clearly displayed on each listing.",
    },
    {
      question: "How can I list my pet for adoption?",
      answer: "Create an account or log in, then open 'Add Listing' inside your Dashboard. Fill out the form with your pet's details, attach a photo, and submit. Your listing will appear on the platform immediately for potential adopters to view.",
    },
    {
      question: "Can I sell pet supplies on PawMart?",
      answer: "Yes! PawMart supports listings for pet food, accessories, toys, and care products. Simply select the appropriate category when creating your listing and set your price. Buyers can order directly through the platform.",
    },
    {
      question: "How do payments work?",
      answer: "PawMart connects buyers and sellers directly. Payment arrangements are made between both parties during the meet-up or delivery. We recommend discussing payment methods (cash or digital payment) before finalizing the transaction.",
    },
    {
      question: "Can I update or delete my listings?",
      answer: "Absolutely! Visit 'My Listings' in your Dashboard to view all your active posts. You can edit details by clicking the 'Edit' button or remove listings using the 'Delete' button. Changes take effect immediately.",
    },
    {
      question: "How do I contact a seller or pet owner?",
      answer: "Each listing displays the owner's email address on the details page. You can reach out directly via email to ask questions, schedule a visit, or arrange pickup/delivery.",
    },
    {
      question: "What areas does PawMart serve?",
      answer: "PawMart operates nationwide across Bangladesh. Each listing shows the location, allowing you to find pets and supplies near you. We encourage local meetups for safe and convenient transactions.",
    },
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-14 sm:py-16 bg-base-100 transition-colors duration-300">
      <title>FAQ</title>
      <div className="page-container">
        {/* Header */}
        <div className="text-center mb-10 sm:mb-12">
          <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-primary mb-2">
            <span className="w-5 h-px bg-linear-to-r from-blue-600 to-cyan-600" />
            Quick Answers
          </span>

          <h2 className="text-3xl sm:text-4xl font-bold text-base-content tracking-tight mb-3">
            Frequently Asked{' '}
            <span className="bg-linear-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
              Questions
            </span>
          </h2>

          <p className="text-base-content/70 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">
            Everything you need to know about adopting, listing, and ordering on PawMart.
          </p>
        </div>

        {/* Clean Accordion Stack */}
        <div className="w-full space-y-3">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className={`bg-base-100 rounded-2xl border transition-all duration-200 overflow-hidden ${
                  isOpen
                    ? 'border-primary/50 shadow-md shadow-blue-600/5'
                    : 'border-base-content/10 hover:border-primary/30'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleFAQ(index)}
                  aria-expanded={isOpen}
                  className="w-full text-left px-5 py-4 sm:px-6 sm:py-5 flex items-center justify-between gap-4 cursor-pointer"
                >
                  <div className="flex items-center gap-3.5 sm:gap-4 min-w-0">
                    <span
                      className={`text-xs font-mono font-bold shrink-0 px-2 py-1 rounded-lg transition-colors ${
                        isOpen
                          ? 'bg-linear-to-r from-blue-600/15 to-cyan-600/15 text-primary'
                          : 'bg-base-200 text-base-content/55'
                      }`}
                    >
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <h3
                      className={`text-sm sm:text-base md:text-lg font-semibold leading-snug transition-colors ${
                        isOpen ? 'text-primary' : 'text-base-content'
                      }`}
                    >
                      {faq.question}
                    </h3>
                  </div>

                  <span
                    className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all duration-200 ${
                      isOpen
                        ? 'bg-linear-to-r from-blue-600 to-cyan-600 text-white'
                        : 'bg-base-200 text-base-content/70'
                    }`}
                  >
                    {isOpen ? (
                      <Minus className="w-4 h-4" />
                    ) : (
                      <Plus className="w-4 h-4" />
                    )}
                  </span>
                </button>

                <div
                  className={`grid transition-all duration-300 ease-in-out ${
                    isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 pb-5 sm:px-6 sm:pb-6 pl-14 sm:pl-16 text-sm sm:text-[15px] text-base-content/75 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
