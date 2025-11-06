"use client";

import ImageWithCard from "@/components/UI/ImageWithCard";
import TransparentCard from "@/components/UI/TransparentCard";
import ClientTestymonial from "@/components/widgetes/ClientTestymonial";
import FeetBack from "@/components/widgetes/FeetBack";
import SwiperComponent from "@/components/widgetes/SwiperComponent";

type Props = {};

export default function Page({}: Props) {
  const fakeDataFromBigCard = [
    {
      img: "/services/Culicov.png",
      title: "Transit Media",
      subtitle:
        "Transit Media advertising has grown as technology to reach market.",
      secondImg: "/ourSvgs/car.svg",
    },
    {
      img: "/services/RusFarm.png",
      title: "Bus Shelter",
      subtitle:
        "Bus Shelter advertising has grown as technology to reach market.",
      secondImg: "/ourSvgs/board.svg",
    },
    {
      img: "/services/Sultan.png",
      title: "Digital Displays",
      subtitle:
        "Digital Displays advertising has grown as technology to reach market.",
      secondImg: "/ourSvgs/bilbord.svg",
    },
    {
      img: "/services/ChikenHause.png",
      title: "Mobile Billboard",
      subtitle:
        "Mobile billboard advertising has grown as technology to reach market.",
      secondImg: "/ourSvgs/table.svg",
    },
    {
      img: "/services/Zuhra.png",
      title: "Hoarding",
      subtitle:
        "Hoarding billboard advertising has grown as technology to reach market.",
      secondImg: "/ourSvgs/printer.svg",
    },
    {
      img: "/services/Gemotest.png",
      title: "Metro Ads",
      subtitle:
        "Metro billboard advertising has grown as technology to reach market.",
      secondImg: "/ourSvgs/document.svg",
    },
  ];

  const fakeDataFromSmallCard = [
    {
      img: "/services/StackOfPaper.svg",
      title: "MULTI FORMAT MEDIA",
      descrioption:
        "Billboards capture repeat exposure business message more effectively than almost .",
    },
    {
      img: "/services/Star.svg",
      title: "SMARTLY PLANNED",
      descrioption:
        "Start building your brand with the strategic one. an industry that your brand with y expertise to solutions.",
    },
    {
      img: "/services/House.svg",
      title: "BUILD BRANDS",
      descrioption:
        "A business is only as good as its strategic process, and that’s what contributes to expectations.",
    },
    {
      img: "/services/Car.svg",
      title: "TRANSPORT MEDIA",
      descrioption:
        "Billboards capture repeat exposure business message more effectively than almost.",
    },
    {
      img: "/services/Flag.svg",
      title: "PLACED IN HIGH AREA",
      descrioption:
        "Start building your brand with the strategic one. an industry that your brand with the strategic.",
    },
    {
      img: "/services/Phone.svg",
      title: "24/7 SUPPORT",
      descrioption:
        "A business is only as good as its strategic process, and that’s what contributes to expectations.",
    },
  ];

  return (
    <div className="flex flex-col">
      <div
        className="relative bg-cover bg-center bg-no-repeat min-h-[500px] flex flex-col items-center justify-center text-white"
        style={{ backgroundImage: "url('/services/CheffBurgerBg.png')" }}
      >
        <div className="absolute inset-0 bg-[rgba(0,0,0,0.4)]" />

        <div className="relative z-10 text-center px-4">
          <h1 className="text-[36px] sm:text-[48px] font-semibold mb-5">
            What We Provide For You
          </h1>
          <div className="flex items-center justify-center gap-2 text-[14px] font-semibold">
            <span>Home</span>
            <img src="/ourSvgs/arrowRightWhite.svg" alt="arrow" />
            <span>Services</span>
          </div>
        </div>
      </div>

      <div className="max-w-[1300px] mx-auto px-4 md:px-8 py-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {fakeDataFromBigCard.map((item, index) => (
          <div key={index} className="flex justify-center transition-transform">
            <ImageWithCard
              mainImg={item.img}
              secondImg={item.secondImg}
              title={item.title}
              description={item.subtitle}
            />
          </div>
        ))}
      </div>

      <div
        className="relative bg-cover bg-no-repeat bg-center text-white"
        style={{ backgroundImage: "url('/services/MetroBg.png')" }}
      >
        <div className="absolute inset-0 md:bg-[rgba(13,0,34,0.8)] bg-[rgba(13,0,34,0.66)]" />

        <div className="relative z-10 xl:py-[130px] lg:py-[60px] py-[30px] flex flex-col items-center text-center px-6">
          <p className="uppercase text-[14px] font-semibold text-[#42980C]">
            OUR SPECIFICATION
          </p>
          <h2 className="uppercase sm:text-[40px] text-[30px] lg:text-[60px] font-bold md:mb-14 mb-5">
            Why CHOOSE US <span className="text-[#42980C]">.</span>
          </h2>

          <div className="max-w-[1100px] pl-5 w-full text-left grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-10">
            {fakeDataFromSmallCard.map((item, index) => (
              <TransparentCard
                key={index}
                svg={item.img}
                title={item.title}
                description={item.descrioption}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="flex items-center justify-center xl:mb-[150px] lg:mb-[100px] mb-[75px]">
        <ClientTestymonial />
      </div>

      <div className="lg:py-[90px] py-[50px] flex justify-center items-center mb-[70px]">
        <SwiperComponent />
      </div>

      <div>
        <FeetBack />
      </div>
    </div>
  );
}
