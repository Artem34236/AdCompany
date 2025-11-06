"use client";
import Accordion from "../UI/Accordion";

type Props = {};

export default function FeetBack({}: Props) {
  return (
    <div className="flex min-h-[848px] md:flex-row flex-col">
      <div
        style={{
          backgroundImage: "url(/ourImages/CoffePointBlack.png)",
        }}
        className="md:w-1/2 bg-cover md:h-auto h-[460px] bg-no-repeat flex justify-center md:justify-end items-stretch px-2.5 lg:p-0 relative z-2"
      >
        <div className="bg-white h-[550px] absolute top-6 md:static xl:max-w-[555px] max-w-[400px] md:h-full lg:px-[55px] px-[30px] py-2.5 flex flex-col items-center justify-center xl:gap-[75px] gap-10">
          <div className="max-w-[425px]">
            <p className="font-bold text-[#42980C] xl:mb-3 mb-2">FAQS</p>
            <h2 className="font-bold xl:text-[60px] md:text-[40px] text-[30px] xl:leading-[60px]">
              MOST ASKED QUESTIONS
            </h2>
          </div>
          <div className="flex flex-col lg:gap-4 ga-2">
            <Accordion
              item={{
                title: "What Is agency ?",
                content:
                  "Start building your brand equity with the strategic one. Creative has been focusing on project management. your brand equity with the strategic one.",
              }}
            />

            <Accordion
              item={{
                title: "How to purchase ?",
                content:
                  "Start building your brand equity with the strategic one. Creative has been focusing on project management. your brand equity with the strategic one.",
              }}
            />

            <Accordion
              item={{
                title: "Can i use for free?",
                content:
                  "Start building your brand equity with the strategic one. Creative has been focusing on project management. your brand equity with the strategic one.",
              }}
            />

            <Accordion
              item={{
                title: "Dont be hesitate",
                content:
                  "Start building your brand equity with the strategic one. Creative has been focusing on project management. your brand equity with the strategic one.",
              }}
            />
          </div>
        </div>
      </div>
      <div
        style={{
          backgroundImage: "url(/ourImages/Culicov.png)",
        }}
        className="md:w-1/2 bg-cover relative h-[680px] md:h-auto bg-no-repeat flex md:justify-start justify-center items-center px-2.5 2xl:pl-[135px] lg:pl-20"
      >
        <form
          className="lg:max-w-[480px] md:static top-[110px] absolute max-w-[400px] px-[50px] py-10 bg-[#42980C]"
          onSubmit={(e) => e.preventDefault()}
        >
          <h2 className="md:text-[30px] text-[20px] font-bold text-white uppercase lg:mb-[30px] mb-5">
            Reach out via the from below
          </h2>

          <input
            className="outline-none text-white py-4 px-2 border-b border-[#FFFFFFB3] w-full lg:mb-[30px] mb-5"
            placeholder="Name"
            type="text"
          />

          <input
            className="outline-none text-white py-4 px-2 border-b border-[#FFFFFFB3] w-full lg:mb-[30px] mb-5"
            placeholder="Surname"
            type="text"
          />

          <input
            className="outline-none text-white py-4 px-2 border-b border-[#FFFFFFB3] w-full lg:mb-[30px] mb-5"
            placeholder="Email"
            type="text"
          />

          <input
            className="outline-none text-white py-4 px-2 border-b border-[#FFFFFFB3] w-full mb-12"
            placeholder="Phone"
            type="text"
          />

          <button className="uppercase text-[17px] font-bold text-white py-3 px-8 shadow-[0px_5px_12px_0px_#00000040] border-[#bebcbc] border cursor-pointer">
            Submit form
          </button>
        </form>
      </div>
    </div>
  );
}
