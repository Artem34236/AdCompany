"use client";
import { useState } from "react";

type AccordionItem = {
  title: string;
  content: string;
};

export default function Accordion({ item }: { item: AccordionItem }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="transition-all duration-300 max-w-[430px]">
      {/* Заголовок */}
      <button
        onClick={() => setIsOpen((prev) => !prev)}
        className="w-full flex items-center md:gap-3 gap-2 text-left cursor-pointer ml-[15px]"
      >
        <p
          className={`rounded md:text-[35px] text-[28px] transition-all text-[#42980C] duration-300`}
        >
          {isOpen ? "-" : "+"}
        </p>
        <span className="md:text-[18px] text-[10px] font-semibold text-[#111] mt-0.5">
          {item.title}
        </span>
      </button>

      {/* Контент */}
      <div
        className={`overflow-hidden transition-all duration-500 ${
          isOpen ? "max-h-[100px]" : "max-h-0"
        }`}
      >
        <p className="text-[#A8A8A8] md:text-[16px] text-[9px] leading-[26px]">
          {item.content}
        </p>
      </div>
    </div>
  );
}
