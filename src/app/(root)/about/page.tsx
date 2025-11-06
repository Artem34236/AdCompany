import ClientTestymonial from "@/components/widgetes/ClientTestymonial";
import FeetBack from "@/components/widgetes/FeetBack";
import SwiperComponent from "@/components/widgetes/SwiperComponent";

type Props = {};

export default function page({}: Props) {
  return (
    <div>
      {/* Шапка */}
      <div
        className="relative bg-cover bg-center bg-no-repeat min-h-[600px] flex flex-col items-center justify-center text-white"
        style={{ backgroundImage: "url('/ourImages/Candy.png')" }}
      >
        <div className="absolute inset-0 bg-[rgba(0,0,0,0.4)]" />
      </div>

      {/*О нас: */}

      <div className="flex items-center lg:justify-between justify-center max-w-[1200px] md:mx-auto lg:gap-8 py-[150px] px-3">
        <div className="max-w-[602px] mb-[60px]">
          <div className="flex items-center lg:gap-[30px] gap-2.5 mb-7">
            <h2 className="text-[40px] lg:max-w-full max-w-40 font-semibold leading-8">
              Who we are
            </h2>
            <div className="h-px w-[200px] bg-[#42980C]" />
          </div>
          <div className="text-[15px] text-[#828282] flex flex-col gap-10 mb-11">
            <p>
              We are a value-driven organization. Our core values inspire us to
              push our boundaries and set benchmarks for others.
            </p>
            <p>
              Start building your brand equity with the strategic one. Creative
              has been focusing on project management & implementation through
              cooperation.
            </p>
          </div>
          <div className="flex sm:items-center sm:gap-2 gap-[25px] justify-between sm:flex-row flex-col">
            <div className="max-w-[260px]">
              <h5 className="text-[18px] font-semibold mb-2.5">MISSION</h5>
              <p className="text-[14px] text-[#828282]">
                Start building your brand with the strategic one. industry
                expertise to solutions that has been focusing on project &
                implementation through
              </p>
            </div>
            <div className="max-w-[260px]">
              <h5 className="text-[18px] font-semibold mb-2.5">CORE VALUES</h5>
              <p className="text-[14px] text-[#828282]">
                We are a value-driven organization. Our core values inspire us
                to push as been focusing on project & implementation through
              </p>
            </div>
          </div>
        </div>
        <div className="lg:flex flex-col items-center justify-center gap-[26px] hidden">
          <img
            className="max-w-[190px] w-full"
            src="/footer/ShortLogo.svg"
            alt="ShortLogo"
          />
          <img
            className="w-[560px]"
            src="/footer/ShortLogoName.svg"
            alt="ShortLogoName"
          />
        </div>
      </div>

      {/* Эксперты в сфере рекламы */}

      <div className="max-w-[800px] mx-auto flex items-center justify-between px-2.5 pr-10 mb-[76px] flex-wrap gap-20">
        <div className="flex flex-col justify-center items-center">
          <h3 className="text-[36px] uppercase text-[#42980C]">249K</h3>
          <p className="text-[14px]">Brand Advertised​</p>
        </div>
        <div className="flex flex-col justify-center items-center">
          <h3 className="text-[36px] uppercase text-[#42980C]">787K</h3>
          <p className="text-[14px]">Screens Place</p>
        </div>
        <div className="flex flex-col justify-center items-center">
          <h3 className="text-[36px] uppercase text-[#42980C]">148+</h3>
          <p className="text-[14px]">Campaign Completed</p>
        </div>
        <div className="flex flex-col justify-center items-center">
          <h3 className="text-[36px] uppercase text-[#42980C]">188K</h3>
          <p className="text-[14px]">Happy Clients​</p>
        </div>
      </div>

      <div className="w-full flex lg:flex-row flex-col relative mb-[30px]">
        <div
          style={{
            backgroundImage: "url(/about/weBg.png)", // для img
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
              <p className="mb-[15px]">
                Strategy <span className="ml-[100px]">80%</span>
              </p>

              <div className="h-1 w-[420px] bg-[#42980C] relative">
                <div className="h-1 bg-white w-[42px] absolute right-0"></div>
              </div>
            </div>

            <div className="lg:mb-[25px] mb-[18px]">
              <p className="mb-[15px]">
                Performance <span className="ml-[50px]">85%</span>
              </p>

              <div className="h-1 w-[420px] bg-[#42980C] relative">
                <div className="h-1 bg-white w-[105px] absolute right-0"></div>
              </div>
            </div>

            <div>
              <p className="mb-[15px]">
                Planning <span className="ml-[85px]">70%</span>
              </p>

              <div className="h-1 w-[420px] bg-[#42980C] relative">
                <div className="h-1 bg-white w-[84px] absolute right-0"></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Остальные секции */}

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
