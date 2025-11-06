"use client";

import { useEffect, useState } from "react";
import PortfolioCard from "@/components/UI/PortfolioCard";

type PortfolioItem = {
  img: string;
  title: string;
  subtitle: string;
};

export default function Page() {
  const fakeData: PortfolioItem[] = [
    {
      img: "/ourImages/Zuhra.png",
      title: "A vertical traditional",
      subtitle: "creative",
    },
    {
      img: "/ourImages/SultanCafe.png",
      title: "",
      subtitle: "billboard shopping",
    },
    {
      img: "/ourImages/chickenHouse.png",
      title: "Billboard Information",
      subtitle: "billboard",
    },
    {
      img: "/ourImages/GemoTest.png",
      title: "Pods Casting",
      subtitle: "digital",
    },
    { img: "/ourImages/Sea.png", title: "Mockup Agency", subtitle: "creative" },
    {
      img: "/ourImages/CheffBurger.png",
      title: "Scientific Poster Products",
      subtitle: "creative",
    },
    {
      img: "/ourImages/Tocoh.png",
      title: "A vertical traditional",
      subtitle: "creative",
    },
    {
      img: "/ourImages/CulicovCoffe.png",
      title: "A vertical traditional",
      subtitle: "creative",
    },
    {
      img: "/ourImages/Alojan.png",
      title: "A vertical traditional",
      subtitle: "creative",
    },
    {
      img: "/ourImages/Candy.png",
      title: "A vertical traditional",
      subtitle: "creative",
    },
    {
      img: "/ourImages/Megacom.png",
      title: "A vertical traditional",
      subtitle: "creative",
    },
    {
      img: "/ourImages/Artel.png",
      title: "A vertical traditional",
      subtitle: "creative",
    },
    {
      img: "/ourImages/Sonun.png",
      title: "A vertical traditional",
      subtitle: "creative",
    },
    {
      img: "/ourImages/Tabaka.png",
      title: "A vertical traditional",
      subtitle: "creative",
    },
    {
      img: "/ourImages/Asem.png",
      title: "A vertical traditional",
      subtitle: "creative",
    },
    {
      img: "/ourImages/Dubay.png",
      title: "A vertical traditional",
      subtitle: "creative",
    },
    {
      img: "/ourImages/DaamduCoffe.png",
      title: "A vertical traditional",
      subtitle: "creative",
    },
    {
      img: "/ourImages/Cherepushka.png",
      title: "A vertical traditional",
      subtitle: "creative",
    },
    {
      img: "/ourImages/Shahlik.png",
      title: "A vertical traditional",
      subtitle: "creative",
    },
    {
      img: "/ourImages/Beelain.png",
      title: "A vertical traditional",
      subtitle: "creative",
    },
    {
      img: "/ourImages/Meerim.png",
      title: "A vertical traditional",
      subtitle: "creative",
    },
    {
      img: "/ourImages/SushiPizza.png",
      title: "A vertical traditional",
      subtitle: "creative",
    },
    {
      img: "/ourImages/ShahlikSaray.png",
      title: "A vertical traditional",
      subtitle: "creative",
    },
    {
      img: "/ourImages/GemoTest2.png",
      title: "A vertical traditional",
      subtitle: "creative",
    },
  ];

  const [visibleCount, setVisibleCount] = useState(6); // по умолчанию 6
  const [isExpanded, setIsExpanded] = useState(false);

  useEffect(() => {
    if (window.innerWidth < 640) {
      setVisibleCount(3); // если мобильная версия — показываем 3
    }
  }, []);

  const handleShowMore = () => {
    if (isExpanded) {
      setVisibleCount(window.innerWidth < 640 ? 3 : 6);
      setIsExpanded(false);
    } else {
      setVisibleCount(fakeData.length);
      setIsExpanded(true);
    }
  };

  const displayedData = fakeData.slice(0, visibleCount);

  return (
    <div>
      {/* Верхний баннер */}
      <div
        className="bg-no-repeat bg-cover min-h-[635px] flex items-center flex-col justify-center pt-[100px]"
        style={{ backgroundImage: "url('/portfolio/mainBg.png')" }}
      >
        <h1 className="text-[36px] lg:text-left text-center  font-semibold text-white">
          Portfolio
        </h1>
        <div className="flex items-center gap-2 text-[14px] font-semibold text-white">
          Home
          <img src="/ourSvgs/arrowRightWhite.svg" alt="arrowRightWhite" />
          Portfolio
        </div>
      </div>

      {/* Сетка карточек */}
      <div className="lg:max-w-[1200px] max-w-[900px] mx-auto grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 xl:gap-8 lg:gap-5 gap-2.5 lg:py-15 py-7 px-2.5">
        {displayedData.map((item: PortfolioItem, index) => (
          <PortfolioCard
            key={index}
            img={item.img}
            title={item.title}
            subtitle={item.subtitle}
          />
        ))}
      </div>

      {/* Кнопка "Show more" */}
      <button
        onClick={handleShowMore}
        className="px-[50px] py-3 text-[24px] border-2 block mx-auto border-[#42980C] mb-[90px] cursor-pointer transition-colors duration-300 hover:bg-[#42980C] hover:text-white"
      >
        {isExpanded ? "Show less" : "Show more"}
      </button>
    </div>
  );
}
