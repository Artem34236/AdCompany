"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

type Props = {
  className?: string;
};

export default function SwiperComponent({ className = "" }: Props) {
  const path = [
    "/ImagesfromSwiper/1.png",
    "/ImagesfromSwiper/2.png",
    "/ImagesfromSwiper/3.png",
    "/ImagesfromSwiper/4.png",
    "/ImagesfromSwiper/5.png",
    "/ImagesfromSwiper/6.png",
    "/ImagesfromSwiper/7.png",
    "/ImagesfromSwiper/8.png",
    "/ImagesfromSwiper/9.png",
    "/ImagesfromSwiper/10.png",
    "/ImagesfromSwiper/11.png",
    "/ImagesfromSwiper/12.png",
    "/ImagesfromSwiper/13.png",
    "/ImagesfromSwiper/14.png",
    "/ImagesfromSwiper/15.png",
    "/ImagesfromSwiper/16.png",
    "/ImagesfromSwiper/17.png",
  ];

  return (
    <div className={`relative w-full 2xl:max-w-[1200px] lg:max-w-[800px] sm:max-w-[500px] max-w-[300px] ${className}`}>
      <Swiper
        modules={[Navigation, Autoplay]}
        spaceBetween={40}
        slidesPerView={5}
        loop
        autoplay={{
          delay: 2500,
          disableOnInteraction: false,
        }}
        navigation={{
          nextEl: ".swiper-button-next",
          prevEl: ".swiper-button-prev",
        }}
        breakpoints={{
          320: { slidesPerView: 2, spaceBetween: 16 },
          640: { slidesPerView: 4, spaceBetween: 24 },
          1024: { slidesPerView: 5, spaceBetween: 40 },
        }}
        className="flex items-center"
      >
        {path.map((item, index) => (
          <SwiperSlide
            key={index}
            className="flex justify-center items-center py-4 sm:py-6"
          >
            <div className="flex justify-center items-center w-full h-20 sm:h-[100px] md:h-[120px]">
              <img
                src={item}
                alt={`logo-${index}`}
                className="max-h-16 md:max-h-20 w-auto object-contain transition-all duration-300"
              />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Стрелки */}
      <div className="swiper-button-prev text-[#828282]! w-8! h-8! after:text-[20px] sm:after:text-[24px] hover:opacity-70 transition absolute top-[calc(50%+14px)]! left-[-50px]! sm:-left-12! md:-left-16!"></div>
      <div className="swiper-button-next text-[#828282]! w-8! h-8! after:text-[20px] sm:after:text-[24px] hover:opacity-70 transition absolute top-[calc(50%+14px)]! right-[-50px]! sm:-right-12! md:-right-16!"></div>
    </div>
  );
}
