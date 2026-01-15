import React from "react";
import Image from "next/image";

const Footer = () => {
  return (
    <>
      <footer className="w-full bg-tertiary pb-[2rem] md:pt-[4.625rem] pb-[2rem] md:pb-[6.6875rem]">
        <div className="template">
          <div className="grid grid-cols-12 gap-y-15">

            <div className="col-span-12 md:col-span-4">
              <div className="relative h-[14.8125rem] w-full">
                <Image src="/footer/footer-rocket.png" fill alt="footer-rocket" className="object-contain"/>
              </div>
              <div className="text">
                <h5 className="text-lg lg:text-[1.375rem] font-black">Wealth Transfer Coin</h5>
                <p className="text-sm lg:text-xl leading-25 font-normal">Buy WTC and make an impact in <br className="hidden lg:inline-block"/> Children's lives while benefiting from <br className="hidden lg:inline-block"/> great rewards.</p>
              </div>
            </div>

            <div className="col-span-12 md:col-span-4
            ">
              <h4 className="text-lg lg:text-[1.5625rem] font-semibold">See Us in Person</h4>
              <ul className="flex flex-col gap-y-[1.25rem] list-disc list-inside text-sm lg:text-[1.25rem] mt-[1.25rem] mb-[1.3125rem] ml-[0.6875rem]">
                <li className="">
                  <a href="javascript:;" className="">
                    South Africa, Johannesburg
                  </a>
                </li>
                <li className="">
                  <a href="javascript:;" className="">
                    Zimbabwe, Harare
                  </a>
                </li>
                <li>
                  <a href="javascript:;" className="">
                    Tanzania, Zanzibar
                  </a>
                </li>
                <li>
                  <a href="javascript:;" className="">
                    Uganda, Kampala
                  </a>
                </li>
              </ul>
              <p className="text-[1.25rem] font-semibold">Ireland, County Kerry</p>
            </div>

            <div className="col-span-12 md:col-span-4">
              <h4 className="text-lg lg:text-[1.5625rem] font-bold mb-[1.1875rem]">Contact us</h4>
              <h5 className="text-[1rem] text-[1.25rem] font-semibold">@wealthtrasfercoin</h5>
              <ul className="text-sm lg:text-[1.25rem] mt-[1.125rem] mb-[1.25rem] flex flex-col gap-y-[1.25rem]">
                <li className="">
                  <a href="javascript:;" className="">
                    Telegram
                  </a>
                </li>
                <li className="">
                  <a href="javascript:;" className="">
                    Instagram
                  </a>
                </li>
                <li>
                  <a href="javascript:;" className="">
                    YouTube
                  </a>
                </li>
                <li>
                  <a href="javascript:;" className="">
                    WhatsApp
                  </a>
                </li>
              </ul>

              <p className="text-lg text-[1.25rem] font-semibold mb-[0.875rem]">wealthtransfercoin777@gmail.com</p>
              <p className="text-lg text-[1.25rem] font-semibold">+353 899 754 041</p>
            </div>
            
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;
