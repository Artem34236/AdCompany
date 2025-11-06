import ImageWithCard from "@/components/UI/ImageWithCard";
import ClientTestymonial from "@/components/widgetes/ClientTestymonial";
import FeetBack from "@/components/widgetes/FeetBack";
import SwiperComponent from "@/components/widgetes/SwiperComponent";

type Props = {};

export default function page({}: Props) {
  return (
    <div>
      {/* Секция один */}
      <div
        style={{ background: "url('/home/MainImage.png')" }}
        className="flex flex-col-reverse md:flex-row justify-center items-center gap-[45px] lg:gap-[100px] bg-cover bg-no-repeat xl:px-[100px] px-[50px] xl:py-[188px] lg:py-40 py-[97px]"
      >
        <div className="max-w-[800px]">
          <h1 className="2xl:text-[48px] xl:text-[38px] lg:text-[28px] text-[20px] text-[#FFFFFF] font-extrabold uppercase">
            Центр креативной рекламы и полиграфии
          </h1>
          <h1 className="text-[#70CD35] 2xl:max-w-[500px] xl:max-w-[400px] lg:max-w-[300px] max-w-[200px] 2xl:text-[48px] xl:text-[38px] lg:text-[28px] text-[20px] font-extrabold uppercase">
            «ACTIVE DИЗАЙН» 16 лет опыта
          </h1>
        </div>
        <div>
          <img
            className="md:w-auto w-[310px]"
            src="/home/Services.svg"
            alt="Services"
          />
        </div>
      </div>

      {/* Секция два */}

      <div className="py-[68px] px-5">
        <h2 className="lg:text-[60px] text-[30px] font-bold text-center uppercase lg:mb-[68px] mb-[25px]">
          OUR SERVICES <span className="text-[#70CD35]">.</span>
        </h2>

        <div className="flex justify-center items-center gap-10 flex-wrap">
          <ImageWithCard
            title="Metro Ads"
            description="Metro billboard advertising has grown as technology to reach market."
            mainImg="/ourImages/CoffePoint.png"
            secondImg="/ourSvgs/car.svg"
          />
          <ImageWithCard
            title="Bus Shelter"
            description="Hoarding billboard advertising has grown as technology to reach market."
            mainImg="/ourImages/Zuhra.png"
            secondImg="/ourSvgs/board.svg"
          />
          <ImageWithCard
            title="Mobile Billboard"
            description="Mobile billboard advertising has grown as technology to reach market."
            mainImg="/ourImages/Sea.png"
            secondImg="/ourSvgs/bilbord.svg"
          />
        </div>
      </div>

      {/* Секция три */}

      <div className="w-full flex lg:flex-row flex-col relative">
        <div
          style={{
            backgroundImage: "url(/ourImages/Candy.png)", // для img
          }}
          className="lg:w-[50%] relative text-[#FFFFFF] bg-cover bg-no-repeat py-[50px] lg:py-[110px] flex lg:justify-end sm:justify-center items-center px-5 lg:pr-[65px]"
        >
          {/* затемняющий слой  */}
          <div className="absolute bg-[#0000004a] inset-0"></div>
          <p className="lg:text-[60px] text-[30px] max-w-[204px] font-bold lg:max-w-[405px] lg:leading-[60px] z-3 sm:text-center lg:text-right">
            Эксперты в сфере рекламы
          </p>
        </div>

        <div
          style={{
            backgroundImage: "url(/home/MusicalBg.png)", // для img
          }}
          className="lg:w-[50%] sm:bg-[#020202] bg-cover bg-no-repeat bg-[#0C0C0C] py-[50px] sm:py-[110px] xl:pl-[90px] flex xl:block px-5 justify-center"
        >
          <div className="text-white">
            <p className="lg:text-[24px] md:text-[16px] text-[14px] lg:max-w-[400px] max-w-[300px] mb-[42px]">
              Providing expert assistance with billboard advertising for 25
              years. quickly present you
            </p>

            <div className="lg:mb-[25px] mb-[18px]">
              <p className="mb-[15px]">Strategy</p>
              <div className="h-1 w-[420px] bg-[#42980C] relative">
                <div className="h-1 bg-white w-[42px] absolute right-0"></div>
              </div>
            </div>

            <div className="lg:mb-[25px] mb-[18px]">
              <p className="mb-[15px]">Performance</p>
              <div className="h-1 w-[420px] bg-[#42980C] relative">
                <div className="h-1 bg-white w-[105px] absolute right-0"></div>
              </div>
            </div>

            <div>
              <p className="mb-[15px]">Planning</p>
              <div className="h-1 w-[420px] bg-[#42980C] relative">
                <div className="h-1 bg-white w-[84px] absolute right-0"></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Секция Четыре */}

      <div className="lg:py-[90px] py-[50px] flex justify-center items-center">
        <SwiperComponent />
      </div>

      {/* Секция Пять */}

      <div
        style={{ backgroundImage: "url(/home/OurProjectsBg.png)" }}
        className="bg-cover bg-no-repeat text-center 2xl:pt-[135px] pt-[84px] 2xl:pb-[280px] pb-[315px] relative"
      >
        <p className="uppercase xl:text-[16px] text-[12px] font-bold text-[#42980C]">
          WHAT WE Done
        </p>
        <h2 className="2xl:text-[60px] text-[40px] font-bold text-white">
          OUR PROJECTS <span className="text-[#42980C]">.</span>
        </h2>
        <div className="flex flex-col gap-7 md:flex-row md:gap-0 absolute 2xl:left-[calc(50%-612px)] lg:left-[calc(50%-440px)] md:left-[calc(50%-345px)] left-[calc(50%-175.5px)] 2xl:top-[354px] top-56">
          <div className="flex gap-7 md:gap-0 flex-col justify-between">
            <img
              className="2xl:max-w-[612px] lg:max-w-[440px] max-w-[345px] h-full"
              src="/ourImages/Megacom.png"
              alt="Megacom"
            />
            <img
              className="2xl:max-w-[612px] lg:max-w-[440px] max-w-[345px]"
              src="/ourImages/RusFarm.png"
              alt="RusFarm"
            />
          </div>
          <div className="flex gap-7 md:gap-0 flex-col justify-between">
            <img
              className="2xl:max-w-[612px] lg:max-w-[440px] max-w-[345px]"
              src="/ourImages/CoffePointBlack.png"
              alt="CoffePoint"
            />
            <img
              className="2xl:max-w-[612px] lg:max-w-[440px] max-w-[345px]"
              src="/ourImages/SultanCafe.png"
              alt="SultanCafe"
            />
          </div>
          <div></div>
        </div>
      </div>
      <div className="2xl:mt-[664px] lg:mt-[354px] md:mt-56 mt-[664px]"></div>

      {/* Секция Шесть */}

      <div className="flex justify-center mb-[165px]">
        <ClientTestymonial />
      </div>

      {/* Секция Семь */}

      <div>
        <FeetBack />
      </div>
    </div>
  );
}
