import React, { useState } from 'react';
import { FAQItem } from '../types';
import { ChevronDown, ChevronUp } from 'lucide-react';

interface FAQProps {
  items: FAQItem[];
}

const AccordionItem: React.FC<FAQItem> = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-text-border last:border-0">
      <button
        className="w-full py-5 flex items-center justify-between text-left focus:outline-none"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className={`font-semibold transition-colors ${isOpen ? 'text-brand-teal' : 'text-white'}`}>
          {question}
        </span>
        {isOpen ? (
          <ChevronUp className="w-5 h-5 text-brand-teal" />
        ) : (
          <ChevronDown className="w-5 h-5 text-text-soft" />
        )}
      </button>
      <div
        className={`overflow-hidden transition-all duration-300 ease-in-out ${
          isOpen ? 'max-h-40 opacity-100 mb-5' : 'max-h-0 opacity-0'
        }`}
      >
        <p className="text-text-soft text-sm leading-relaxed pr-8">{answer}</p>
      </div>
    </div>
  );
};

export const FAQ: React.FC<FAQProps> = ({ items }) => {
  return (
    <div className="bg-ocean-deep rounded-2xl border border-text-border px-6 md:px-8">
      {items.map((item, index) => (
        <AccordionItem key={index} {...item} />
      ))}
    </div>
  );
};