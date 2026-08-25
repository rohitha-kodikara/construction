import React, { createContext, useContext, useState, useCallback } from 'react';

const AccordionContext = createContext();
const AccordionItemContext = createContext();

const Accordion = ({ children, type = 'single', collapsible = false, className = "" }) => {
  const [openItems, setOpenItems] = useState([]);

  const toggleItem = useCallback((value) => {
    setOpenItems((prev) => {
      if (type === 'single') {
        return prev.includes(value) ? (collapsible ? [] : prev) : [value];
      }
      return prev.includes(value)
        ? prev.filter((v) => v !== value)
        : [...prev, value];
    });
  }, [type, collapsible]);

  return (
    <AccordionContext.Provider value={{ openItems, toggleItem }}>
      <div className={className}>{children}</div>
    </AccordionContext.Provider>
  );
};

const AccordionItem = ({ children, value, className = "" }) => {
  const { openItems } = useContext(AccordionContext);
  const isOpen = openItems.includes(value);

  return (
    <AccordionItemContext.Provider value={{ value, isOpen }}>
      <div
        className={`border-b border-ink-100 ${className}`}
        data-state={isOpen ? 'open' : 'closed'}
      >
        {children}
      </div>
    </AccordionItemContext.Provider>
  );
};

const AccordionTrigger = ({ children, className = "" }) => {
  const { value, isOpen } = useContext(AccordionItemContext);
  const { toggleItem } = useContext(AccordionContext);

  return (
    <button
      className={`flex w-full items-center justify-between py-4 text-left font-medium transition-colors hover:text-brand-600 ${className}`}
      onClick={() => toggleItem(value)}
      aria-expanded={isOpen}
    >
      {children}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
          isOpen ? 'rotate-180' : ''
        }`}
      >
        <path d="m 6 9 6 6 6 -6" />
      </svg>
    </button>
  );
};

const AccordionContent = ({ children, className = "" }) => {
  const { isOpen } = useContext(AccordionItemContext);

  return (
    <div
      className={`overflow-hidden text-sm transition-all duration-200 ${
        isOpen ? 'max-h-96 pb-4 opacity-100' : 'max-h-0 opacity-0'
      } ${className}`}
      data-state={isOpen ? 'open' : 'closed'}
    >
      {children}
    </div>
  );
};

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent };
export default Accordion;
