"use client";
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#0C0C0C] text-white flex flex-col items-center justify-center px-6 text-center">
      {/* Фоновое изображение (можно заменить на ваш баннер) */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-40"
        style={{
          backgroundImage: "url('/home/OurProjectsBg.png')",
        }}
      />

      {/* Контент */}
      <div className="relative z-10">
        <h1 className="text-[140px] font-extrabold text-[#42980C] leading-none">
          404
        </h1>
        <h2 className="text-3xl md:text-4xl font-semibold mt-2">
          Страница не найдена
        </h2>
        <p className="text-[#A8A8A8] mt-4 max-w-xl mx-auto">
          Похоже, вы попали не туда 😅 Возможно, страница была удалена или
          перемещена.
        </p>

        {/* Кнопка домой */}
        <Link
          href="/"
          className="inline-block mt-8 px-8 py-3 border-2 border-[#42980C] text-[#42980C] rounded-full text-lg font-semibold hover:bg-[#42980C] hover:text-white transition-all duration-300"
        >
          Вернуться на главную
        </Link>
      </div>

      {/* Нижняя часть – бренд */}
      <div className="absolute bottom-8 text-[#828282] text-sm">
        © {new Date().getFullYear()} Active Дизайн — центр креативной рекламы
      </div>
    </div>
  );
}
