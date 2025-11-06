"use client";

import { useScrollLock } from "@/core/hooks/useScrollLock";
import Link from "next/link";
import { useEffect, useState } from "react";

type Props = {};

export default function Header({}: Props) {
  const [isOpen, setIsOpen] = useState(false);

  const { lockScroll, unlockScroll } = useScrollLock();

  useEffect(() => {
    if (isOpen) {
      lockScroll();
    } else {
      unlockScroll();
    }
  }, [isOpen, lockScroll, unlockScroll]);

  return (
    <header className="flex justify-between items-center bg-[#ffffffe8] mx-auto py-2.5 lg:pt-[34px] lg:pb-6 xl:px-[60px] px-5 absolute w-full z-50">
      <Link className="lg:w-[132px] w-[100px]" href="/">
        <img src="/header/Logo.svg" alt="Logo" />
      </Link>

      <nav className="xl:max-w-[420px] lg:max-w-[300px] max-w-[250px] justify-between w-full sm:flex hidden">
        <Link
          className="font-semibold lg:text-[14px] text-[12px] hover:text-[#42980C] transition-all duration-300"
          href="/"
        >
          Home
        </Link>
        <Link
          className="font-semibold lg:text-[14px] text-[12px] hover:text-[#42980C] transition-all duration-300"
          href="/portfolio"
        >
          Potfolio
        </Link>
        <Link
          className="font-semibold lg:text-[14px] text-[12px] hover:text-[#42980C] transition-all duration-300"
          href="/services"
        >
          Service
        </Link>
        <Link
          className="font-semibold lg:text-[14px] text-[12px] hover:text-[#42980C] transition-all duration-300"
          href="/contact"
        >
          Contact
        </Link>
      </nav>

      <div className="xl:gap-[74px] lg:gap-10 md:gap-6 gap-3 sm:flex hidden">
        <div className="flex items-center lg:gap-3.5 gap-2">
          <a href="#" target="_blank" rel="noopener noreferrer">
            <img src="/header/Instagram.svg" alt="Instagram" />
          </a>
          <a href="#" target="_blank" rel="noopener noreferrer">
            <img src="/header/Twitter.svg" alt="Twitter" />
          </a>
          <a href="#" target="_blank" rel="noopener noreferrer">
            <img src="/header/Youtube.svg" alt="Youtube" />
          </a>
          <a href="#" target="_blank" rel="noopener noreferrer">
            <img src="/header/FaceBook.svg" alt="Facebook" />
          </a>
        </div>

        <Link href={'/about'} className="xl:px-[38px] lg:px-7 px-4 duration-300 lg:py-2.5 p-2 border-2 hover:text-white hover:bg-[#42980C] border-[#42980C] text-[12px] font-semibold text-[#828282] cursor-pointer sm:block hidden">
          Contact Us
          <div className="w-full h-px border border-[#42980C]"></div>
        </Link>
      </div>

      <button
        onClick={() => setIsOpen(true)}
        className="sm:hidden cursor-pointer"
      >
        <img src="/header/MobileHeaderMenu.svg" alt="MobileHeaderMenu" />
      </button>

      {/* Мобильный header */}
      <div
        onClick={() => setIsOpen(false)}
        className={`fixed top-0 left-0 w-full h-full flex justify-end transition-all duration-150 sm:hidden overflow-hidden z-50! ${
          isOpen
            ? "bg-[#00000090] opacity-100 pointer-events-auto"
            : "bg-transparent opacity-0 pointer-events-none"
        }`}
      >
        <div
          onClick={(e) => e.stopPropagation()}
          className={`w-[50%] bg-white h-full px-2.5 transition-all duration-150 ${
            !isOpen ? "translate-x-full" : "translate-x-0"
          }`}
        >
          <div className="flex justify-end mb-8">
            <button onClick={() => setIsOpen(false)} className="cursor-pointer">
              X
            </button>
          </div>

          <nav className="flex flex-col justify-between items-center w-full gap-3 mb-5">
            <Link
              className="font-semibold lg:text-[14px] text-[12px] hover:text-[#42980C] transition-all duration-300"
              href="/"
            >
              Home
            </Link>
            <Link
              className="font-semibold lg:text-[14px] text-[12px] hover:text-[#42980C] transition-all duration-300"
              href="/portfolio"
            >
              Potfolio
            </Link>
            <Link
              className="font-semibold lg:text-[14px] text-[12px] hover:text-[#42980C] transition-all duration-300"
              href="/services"
            >
              Service
            </Link>
            <Link
              className="font-semibold lg:text-[14px] text-[12px] hover:text-[#42980C] transition-all duration-300"
              href="/contact"
            >
              Contact
            </Link>
          </nav>

          <div className="flex flex-col mb-3">
            <Link href={'/contact'} className="xl:px-[38px] duration-300 text-center lg:px-7 px-4 lg:py-2.5 p-2 border-2 hover:bg-[#42980C] border-[#42980C] hover:text-white text-[12px] font-semibold text-[#828282] cursor-pointer ">
              Contact Us
              <div className="w-full h-px border border-[#42980C]"></div>
            </Link>
          </div>

          <div className="xl:gap-[74px] lg:gap-10 md:gap-6 gap-3 flex justify-center">
            <div className="flex items-center lg:gap-3.5 gap-2">
              <a href="#" target="_blank" rel="noopener noreferrer">
                <img src="/header/Instagram.svg" alt="Instagram" />
              </a>
              <a href="#" target="_blank" rel="noopener noreferrer">
                <img src="/header/Twitter.svg" alt="Twitter" />
              </a>
              <a href="#" target="_blank" rel="noopener noreferrer">
                <img src="/header/Youtube.svg" alt="Youtube" />
              </a>
              <a href="#" target="_blank" rel="noopener noreferrer">
                <img src="/header/Facebook.svg" alt="Facebook" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
