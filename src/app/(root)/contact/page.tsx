type Props = {};

export default function page({}: Props) {
  return (
    <div>
      <div
        className="relative bg-cover bg-center bg-no-repeat min-h-[500px] flex flex-col items-center justify-center text-white px-2.5"
        style={{ backgroundImage: "url('/contact/SeaBg.png')" }}
      >
        <div className="absolute inset-0 bg-[rgba(0,0,0,0.4)]" />

        <div className="relative z-10 text-center px-4">
          <h1 className="text-[36px] sm:text-[48px] font-semibold mb-5">
            Contact Us
          </h1>
          <div className="flex items-center justify-center gap-2 text-[14px] font-semibold">
            <span>Home</span>
            <img src="/ourSvgs/arrowRightWhite.svg" alt="arrow" />
            <span>Contact</span>
          </div>
        </div>
      </div>

      <div className="max-w-[1200px] mx-auto flex flex-wrap items-center justify-between ">
        <div className="py-[60px] px-3 max-w-[450px] w-full">
          <div>
            <div className="mb-10">
              <h2 className="text-[30px] font-semibold">
                LET'S DISCUSS YOUR NEW PROJECTS NOW
              </h2>
            </div>
            <div className="grid grid-cols-2 gap-[70px]">
              <div>
                <div className="flex items-center gap-[15px] mb-[18px]">
                  <h3 className="text-[16px] font-semibold">ADDRESS</h3>
                  <img src="/contact/Point.svg" alt="Point" />
                </div>
                <div>
                  <p className="max-w-[225px] text-[15px] text-[#828282]">
                    541 Melville Ave, Palo Alto, CA 94301, United States
                  </p>
                </div>
              </div>

              <div>
                <div className="flex items-center gap-[15px] mb-[18px]">
                  <h3 className="text-[16px] font-semibold">PHONE</h3>
                  <img src="/contact/Phone.svg" alt="PHONE" />
                </div>
                <div>
                  <p className="max-w-[225px] text-[15px] text-[#828282]">
                    +1.809.120.4590
                  </p>
                  <p className="max-w-[225px] text-[15px] text-[#828282]">
                    +1.809.120.4590
                  </p>
                </div>
              </div>

              <div>
                <div className="flex items-center gap-[15px] mb-[18px]">
                  <h3 className="text-[16px] font-semibold">OFFICE TIME</h3>
                  <img src="/contact/Clock.svg" alt="Clock" />
                </div>
                <div>
                  <p className="max-w-[225px] text-[15px] text-[#828282]">
                    Wednesday – Saturday 6 am to 8 pm EST
                  </p>
                </div>
              </div>

              <div>
                <div className="flex items-center gap-[15px] mb-[18px]">
                  <h3 className="text-[16px] font-semibold">MAIL US</h3>
                  <img src="/contact/Mail.svg" alt="Mail" />
                </div>
                <div>
                  <p className="max-w-[225px] text-[15px] text-[#828282]">
                    hello@outooriyan.io
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <form className="px-2.5">
          <div className="grid grid-cols-2 gap-x-[35px] gap-y-[50px]">
            <input
              type="text"
              placeholder="Name"
              className="p-2 outline-0 border-b border-[#E6E6E6]"
            />
            <input
              type="text"
              placeholder="Surname"
              className="p-2 outline-0 border-b border-[#E6E6E6]"
            />
            <input
              type="text"
              placeholder="Email"
              className="p-2 outline-0 border-b border-[#E6E6E6]"
            />
            <input
              type="text"
              placeholder="Telephone"
              className="p-2 outline-0 border-b border-[#E6E6E6]"
            />
          </div>

          <input
            type="text"
            placeholder="Message"
            className="p-2 outline-0 border-b border-[#E6E6E6] w-full mt-[85px] mb-[50px]"
          />

          <button className="py-2.5 px-[30px] text-white text-[16px] font-semibold bg-[#42980C] cursor-pointer">
            Submit message
          </button>
        </form>
      </div>

      <div className="mt-20 mb-[115px] max-w-[1200px] mx-auto">
        <img src="/contact/Map.png" alt="Map" />
      </div>
    </div>
  );
}
