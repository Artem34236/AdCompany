"use client";

import { Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

type Props = {};

export default function ClientTestymonial({}: Props) {
  return (
    <div className="max-w-[1018px] w-full px-5 mt-[26px]">
      {/* Верхняя часть */}
      <div className="xl:w-[386px] sm:w-[300px] w-[200px] xl:h-[235px] sm:h-[200px] h-[120px] bg-[#42980C] flex items-center pl-16 md:mb-[15px] mb-2.5">
        <img
          className="xl:mr-[74px] mr-10 sm:w-[100px] w-[66px] xl:w-[134px]"
          src="/ourSvgs/quotes.svg"
          alt="quotes"
        />
        <h2 className="max-w-[438px] xl:text-[60px] sm:text-[40px] text-[30px] font-bold xl:leading-[65px] sm:leading-[50px] leading-[30px]">
          Отзывы Клиентов
        </h2>
      </div>

      {/* Кнопки*/}
      <div className="flex gap-5 justify-end items-center md:mb-[60px] mb-10">
        <button className="md:p-4 p-2 border-2 border-[#A8A8A8] cursor-pointer swiper-prev">
          <img src="/ourSvgs/arrowLeft.svg" alt="arrowLeft" />
        </button>
        <button className="md:p-4 p-2 border-2 border-[#A8A8A8] cursor-pointer swiper-next">
          <img src="/ourSvgs/arrowRight.svg" alt="arrowRight" />
        </button>
      </div>

      <Swiper
        modules={[Navigation]}
        spaceBetween={100}
        slidesPerView={2}
        navigation={{
          nextEl: ".swiper-next",
          prevEl: ".swiper-prev",
        }}
        breakpoints={{
          140: { slidesPerView: 1 },
          600: { slidesPerView: 2, spaceBetween: 40 },
          1280: { slidesPerView: 2, spaceBetween: 100 },
        }}
        className="px-20"
      >
        {/* Отзывы*/}
        <SwiperSlide>
          <div className="max-w-[460px]">
            <p className="lg:text-[20px] text-[16px] font-medium mb-[15px]">
              Experience I found myself working in a true partnership that
              results in an extra incredible of us expertise. work in any
              domestic market
            </p>
            <div className="flex gap-[15px] items-center">
              <img width={60} src="/ourImages/UserLogo1.png" alt="UserLogo1" />
              <div>
                <h4 className="uppercase text-[15px] font-medium">
                  David Mask
                </h4>
                <p className="text-[14px] text-[#A8A8A8]">Actor, Union</p>
              </div>
            </div>
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div className="max-w-[460px]">
            <p className="lg:text-[20px] text-[16px] font-medium mb-[15px]">
              Experience I found myself working in a true partnership that
              results in an extra incredible of us expertise. work in any
              domestic market
            </p>
            <div className="flex gap-[15px] items-center">
              <img width={60} src="/ourImages/UserLogo2.png" alt="UserLogo1" />
              <div>
                <h4 className="uppercase text-[15px] font-medium">
                  David Mask
                </h4>
                <p className="text-[14px] text-[#A8A8A8]">Actor, Union</p>
              </div>
            </div>
          </div>
        </SwiperSlide>

        <SwiperSlide>
          <div className="max-w-[460px]">
            <p className="lg:text-[20px] text-[16px] font-medium mb-[15px]">
              Experience I found myself working in a true partnership that
              results in an extra incredible of us expertise. work in any
              domestic market
            </p>
            <div className="flex gap-[15px] items-center">
              <img width={60} src="/ourImages/UserLogo1.png" alt="UserLogo1" />
              <div>
                <h4 className="uppercase text-[15px] font-medium">
                  David Mask
                </h4>
                <p className="text-[14px] text-[#A8A8A8]">Actor, Union</p>
              </div>
            </div>
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div className="max-w-[460px]">
            <p className="lg:text-[20px] text-[16px] font-medium mb-[15px]">
              Experience I found myself working in a true partnership that
              results in an extra incredible of us expertise. work in any
              domestic market
            </p>
            <div className="flex gap-[15px] items-center">
              <img width={60} src="/ourImages/UserLogo2.png" alt="UserLogo1" />
              <div>
                <h4 className="uppercase text-[15px] font-medium">
                  David Mask
                </h4>
                <p className="text-[14px] text-[#A8A8A8]">Actor, Union</p>
              </div>
            </div>
          </div>
        </SwiperSlide>
      </Swiper>
    </div>
  );
}
