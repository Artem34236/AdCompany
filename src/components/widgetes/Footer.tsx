import Link from "next/link";

type Props = {};

export default function Footer({}: Props) {
  return (
    <footer>
      {/* Верхняя чать footer-а */}

      <div className="w-full flex sm:flex-row flex-col relative lg:text-start text-center ">
        <div className="w-[188px] h-px border-[#42980C] border absolute top-[50%] left-[calc(50%-94px)] lg:block hidden"></div>
        <div className="sm:w-[50%] bg-[#0C0C0C] text-[#FFFFFF] py-[100px] sm:py-[110px] flex lg:justify-end justify-center items-center px-5 lg:pr-[165px]">
          <p className="lg:text-[60px] text-[30px] max-w-[204px] lg:max-w-[405px] lg:leading-[60px]">
            WANT TO WORK WITH US?
          </p>
        </div>
        <div className="sm:w-[50%] sm:bg-[#020202] bg-[#0C0C0C] pb-[100px] sm:py-[110px] lg:pl-[212px] flex lg:block px-5 justify-center">
          <div className="max-w-max">
            <p className="text-[#FFFFFF] lg:mb-[22px] mb-[46px] sm:mb-4">
              CONTACT US
            </p>
            <div className="flex flex-col gap-2.5">
              <p className="text-[#C1C1C1]">(+68) 120034509</p>
              <p className="text-[#C1C1C1]">info@yourdomain.com</p>
              <p className="text-[#C1C1C1]">005 Stokes Isle Apt. 896,</p>
            </div>
            <p className="text-[#C1C1C1]">enaville 10010, USA</p>
          </div>
        </div>
      </div>

      {/* Средняя чать footer-а */}

      <div className="bg-black py-[68px] px-5">
        <div className="max-w-[1200px] mx-auto flex xl:justify-between justify-center gap-16 flex-wrap">
          <div className="flex justify-center flex-col items-center max-w-max sm:text-start text-center">
            <img
              className="max-w-[90px]"
              src="/footer/ShortLogo.svg"
              alt="ShortLogo"
            />
            <img
              className="max-w-[274px]"
              src="/footer/ShortLogoName.svg"
              alt="ShortLogo"
            />
            <div className="flex flex-col gap-2.5">
              <p className="text-[#C1C1C1]">(+68) 120034509</p>
              <p className="text-[#C1C1C1]">info@yourdomain.com</p>
              <p className="text-[#C1C1C1]">005 Stokes Isle Apt. 896,</p>
            </div>
          </div>

          <div className="flex gap-16 justify-between w-full max-w-[420px]">
            <div className="bg-[#020202] mt-[38px]">
              <p className="text-[#FFFFFF] mb-[46px]">USEFUL LINKS</p>
              <div className="flex flex-col gap-2.5">
                <Link href={"/"} className="text-[#C1C1C1]">
                  Home
                </Link>
                <Link href={""} className="text-[#C1C1C1]">
                  About
                </Link>
                <Link href={""} className="text-[#C1C1C1]">
                  Services
                </Link>
                <Link href={""} className="text-[#C1C1C1]">
                  News
                </Link>
                <Link href={""} className="text-[#C1C1C1]">
                  Contact
                </Link>
              </div>
            </div>

            <div className="bg-[#020202] mt-[38px]">
              <p className="text-[#FFFFFF] mb-[46px]">LEGAL</p>
              <div className="flex flex-col gap-2.5">
                <a href={"/"} className="text-[#C1C1C1]">
                  Terms & Conditions
                </a>
                <a href={""} className="text-[#C1C1C1]">
                  Privacy Policy
                </a>
                <a href={""} className="text-[#C1C1C1]">
                  Terms of Sales
                </a>
                <a href={""} className="text-[#C1C1C1]">
                  Whitepaper
                </a>
              </div>
            </div>
          </div>

          <div className="bg-[#020202] mt-[38px]">
            <p className="text-[#FFFFFF] mb-[46px]">SUBSCRIBE</p>

            <form className="flex items-center py-2.5 mb-11 border-b border-[#FFFFFF99] gap-1 max-w-[262px]">
              <img src="/footer/Mail.svg" alt="" />
              <input
                required
                className="outline-0 text-white"
                type="text"
                placeholder="Email"
              />
              <button className="cursor-pointer sm:block hidden">
                <img src="/footer/GreenTlegram.svg" alt="" />
              </button>
            </form>

            <div className="flex items-center lg:gap-3.5 gap-2">
              <a href="#" target="_blank" rel="noopener noreferrer">
                <img src="/footer/WhiteInstagram.svg" alt="Instagram" />
              </a>
              <a href="#" target="_blank" rel="noopener noreferrer">
                <img src="/footer/WhiteTwitter.svg" alt="Twitter" />
              </a>
              <a href="#" target="_blank" rel="noopener noreferrer">
                <img src="/footer/WhiteYoutube.svg" alt="Youtube" />
              </a>
              <a href="#" target="_blank" rel="noopener noreferrer">
                <img src="/footer/WhiteFacebook.svg" alt="Facebook" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Нижняя чать footer-а */}

      <div className="w-full bg-[#111111] py-5 text-center">
        <p className="text-[14px] text-[#C1C1C1]">
          © 2022, ActiveDesign. All rights reserved
        </p>
      </div>
    </footer>
  );
}
