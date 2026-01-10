"use client";
import Image from "next/image";
import { ChevronRight } from "lucide-react";
import CustomButtons from "./CustomButtons";
import Link from "next/link";
import { useRef, useState } from "react";
import ControlButton from "./ControlButton";
import { motion, Variants } from "framer-motion";

const HomePage = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);

  // video logic code
  const togglePlay = () => {
    if (!videoRef.current) return;

    if (videoRef.current.paused) {
      videoRef.current.play();
      setIsPlaying(true);
    } else {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  };

  // animation left and right logic code
  const slideLeft: Variants = {
    hidden: { opacity: 0, x: -180 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        type: "spring",
        stiffness: 60,
        damping: 15,
      },
    },
  };

  const slideRight: Variants = {
    hidden: { opacity: 0, x: 80 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 1,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  // animation top and bottom logic code

  const slideTop: Variants = {
    hidden: { opacity: 0, y: -180 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 120,
        damping: 150,
      },
    },
  };

  const slideBottom: Variants = {
    hidden: { opacity: 0, y: 80 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 1,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  return (
    <>
      {/* hero section start */}
      <section className="bg-[url('/hero/hero-bg.png')] bg-cover bg-center pt-[10.125rem] pb-[7rem]">
        <div className="template">
          <div className="grid grid-cols-12 items-center">
            {/* hero left */}
            <motion.div
              className="col-span-12 md:col-span-6"
              variants={slideLeft}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <div className="hero_left">
                <p className="text-[1.875rem] font-bold text-white">We Have</p>
                <h1 className="text-primary font-bold text-[3.4375rem] mt-[0.5625rem] mb-[0.8125rem]">
                  Talented Childers
                </h1>
                <p className="pg-22 text-pretty text-transform: capitalize">
                  <span>Africa</span> and other less privileged places across{" "}
                  <br className="hidden lg:inline-block" />
                  the world have a{" "}
                  <span className="text-primary">
                    lot of gifted children
                  </span>{" "}
                  that <br className="hidden lg:inline-block" />
                  need support to{" "}
                  <span className="text-primary">nurture their talents</span>,
                  and we <br className="hidden lg:inline-block" />
                  will{" "}
                  <span className="text-primary">
                    do our best by providing
                  </span>{" "}
                  funds <br className="hidden lg:inline-block" />
                  to foster their talents.
                </p>

                {/* hero button section */}
                <div className="flex mt-[1.875rem]">
                  <CustomButtons
                    title="Whitepaper"
                    btnType="submit"
                    containerStyles="
                     metal-btn
                   bg-primary
                   leading-none
                   text-black
                   text-xl
                   px-[1.4375rem] py-[0.8125rem]
                   rounded-2xl 
                   gap-x-2
                   mr-[1.8125rem]
                   hover:bg-primary-hover"
                  >
                    <ChevronRight />
                  </CustomButtons>

                  <Link href="/" className="inline-flex items-center gap-x-2">
                    W.T.C ARMY
                    <ChevronRight />
                  </Link>
                </div>
              </div>
            </motion.div>
            <div className="col-span-12 md:col-span-6">
              <div className="hero_right">
                <div className="group relative w-full overflow-hidden">
                  {/* VIDEO */}
                  <video
                    ref={videoRef}
                    src="/videos/intro video.mp4"
                    poster="/hero/video-poster.PNG"
                    muted
                    loop
                    playsInline
                    className="w-full h-full object-cover rounded-xl"
                  />

                  {/* CONTROLS (hidden until hover) */}
                  <button
                    onClick={togglePlay}
                    className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-hover:pointer-events-auto"
                  >
                    <ControlButton isPlaying={isPlaying} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* step options start */}
      <section className="pt-[8.125rem] pb-[7.1875rem]">
        <div className="template">
          <div className="grid grid-cols-12 gap-y-[5.125rem]">
            {/* top start */}
            <motion.div
              variants={slideRight}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="col-span-12 md:col-span-5"
            >
              <div className="wrapper">
                <img
                  src="/hero/gradutaion.png"
                  className="object-contain mb-[1.4375rem]"
                  alt=""
                />
                <h2 className="text-black">How to Buy WTC : Step 1</h2>
                <p className="text-gray-900 lg:mt-[1.5rem] lg:mb-[1.25rem] leading-30 text-pretty">
                  Make sure you have a MetaMask wallet installed{" "}
                  <br className="hidden lg:inline-block" /> on your browser, or
                  use one of the wallets supported by Wallet{" "}
                  <br className="hidden lg:inline-block" /> Connect (Trust
                  Wallet is <br className="hidden lg:inline-block" /> HIGHLY
                  recommended) Using a desktop browser{" "}
                  <br className="hidden lg:inline-block" />
                  will give you a better purchasing experience. If you{" "}
                  <br className="hidden lg:inline-block" /> are buying on
                  mobile, we recommend using Trust{" "}
                  <br className="hidden lg:inline-block" /> Wallet and
                  connecting through the inbuilt browser.
                </p>
                <div className="flex">
                  <a href="#" className="text-tertiary capitalize">
                    read more
                    <ChevronRight className="inline" />
                  </a>
                </div>
              </div>
            </motion.div>
            <motion.div
              variants={slideLeft}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="col-span-12 md:col-span-6 justify-center flex justify-center"
            >
              <div className="relative h-[18.25rem] w-full">
                <Image
                  src="/hero/how to buy img.png"
                  fill
                  alt="computer operator"
                  className="object-contain"
                />
              </div>
            </motion.div>
            {/* top start */}

            {/* center start */}
            <motion.div
              variants={slideRight}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="col-span-12 md:col-span-6"
            >
              <div className="wrapper">
                <img
                  src="/hero/man.png"
                  className="object-contain mb-[1.4375rem]"
                  alt=""
                />
                <h2 className="text-black">Step 2</h2>
                <p className="text-gray-900 lg:mt-[1.5rem] lg:mb-[1.25rem] leading-30 text-pretty">
                  Once you have your preferred wallet provider ready,
                  <br className="hidden lg:inline-block" />
                  click "Connect Wallet" & select the appropriate{" "}
                  <br className="hidden lg:inline-block" />
                  option. For mobile wallet apps you will need to{" "}
                  <br className="hidden lg:inline-block" />
                  select "Wallet Connect" Buy BNB or ETH with card at{" "}
                  <br className="hidden lg:inline-block" />
                  https://moonpay.com/buy after that it will be sent to{" "}
                  <br className="hidden lg:inline-block" />
                  your wallet. You will then be able to use your{" "}
                  <br className="hidden lg:inline-block" />
                  BNB or ETH to buy WTC.
                </p>
                <div className="flex">
                  <a href="#" className="text-tertiary capitalize">
                    read more
                    <ChevronRight className="inline" />
                  </a>
                </div>
              </div>
            </motion.div>
            <motion.div
              variants={slideLeft}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="col-span-12 md:col-span-6 flex justify-end"
            >
              <div className="wrapper">
                <img
                  src="/hero/bag.png"
                  className="object-contain mb-[1.4375rem]"
                  alt=""
                />
                <h2 className="text-black">Step 3</h2>
                <p className="text-gray-900 lg:mt-[1.5rem] lg:mb-[1.25rem] leading-30 text-pretty">
                  Once you have sufficient ETH or BNB in your Wallet,
                  <br className="hidden lg:inline-block" />
                  you can now swap your ETH or BNB for Wealth{" "}
                  <br className="hidden lg:inline-block" />
                  Transfer Coin (WTC). Put in the amount of WTC you{" "}
                  <br className="hidden lg:inline-block" />
                  wish to purchase and now click buy with BNB or{" "}
                  <br className="hidden lg:inline-block" />
                  ETH. Your wallet provider will ask you to confirm{" "}
                  <br className="hidden lg:inline-block" />
                  the trasnaction and you will also be{" "}
                  <br className="hidden lg:inline-block" />
                  shown the cost of gas.
                </p>
                <div className="flex">
                  <a href="#" className="text-tertiary capitalize">
                    read more
                    <ChevronRight className="inline" />
                  </a>
                </div>
              </div>
            </motion.div>
            {/* center end */}

            {/* bottom start */}
            <div className="col-span-12 flex justify-center mt-[1.75rem]">
              <CustomButtons
                title="Buy W.T.C"
                btnType="submit"
                containerStyles="
                  metal-btn
                  text-black
                  text-xl
                  px-[1.4375rem] py-[0.8125rem]
                  rounded-2xl
                "
              >
                <ChevronRight />
              </CustomButtons>
            </div>
            {/* bottom end */}
          </div>
        </div>
      </section>
      {/* step options end */}

      {/* robot part start */}
      <section className="relative bg-[#D9D9D9] pt-[5.5rem] pb-[8.25rem] overflow-visible">
        <div className="bg-[#D9D9D9]">
          <div className="template">
            <div className="grid grid-cols-12 relative">
              <div className="col-span-6 relative">
                <div className="img_wrapper absolute -top-[15rem] left-0 w-full max-w-[32rem] aspect-[1/1]">
                  <Image
                    src="/hero/robots.png"
                    fill
                    alt="floating robot"
                    className="object-contain"
                    sizes="(min-width: 1024px) 32rem, 100vw"
                  />
                </div>
              </div>
              <div className="col-span-6">
                <p className="text-black leading-[2rem] font-bold">
                  A World in which every child attains the{" "}
                  <br className="hidden lg:inline-block" /> right to survival,
                  protection, development{" "}
                  <br className="hidden lg:inline-block" /> & participation. We
                  take personal <br className="hidden lg:inline-block" />
                  responsibility for using our resources{" "}
                  <br className="hidden lg:inline-block" /> efficiently,
                  achieving measurable results{" "}
                  <br className="hidden lg:inline-block" />, and being
                  accountable to supporters,{" "}
                  <br className="hidden lg:inline-block" />
                  partners and, most of all, children.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* robot part end */}

      {/* The team start */}
      <section className="bg-[url('/hero/team-bg.png')] bg-no-repeat pt-[6.5rem]">
        <div className="template">
          {/* team top */}
          <div className="col-span-12">
            <div className="team_top max-w-[54.3125rem] mx-auto text-center">
              <h2 className="text-primary leading-normal">THE TEAM</h2>
              <p className="pg-25 mt-[1rem] mb-[4.0625rem]">
                <span className="text-primary">We</span> encourage{" "}
                <span className="text-primary">you to</span> BUY{" "}
                <span className="text-primary">our coin</span> not only because
                you{" "}
                <span className="text-primary">
                  will reap <br className="hidden lg:inline-block" /> tremendous
                </span>{" "}
                rewards,{" "}
                <span className="text-primary">but also because you</span> will
                support
                <span className="text-primary">
                  many <br className="hidden lg:inline-block" />
                </span>{" "}
                underprivileged CHILDREN{" "}
                <span className="text-primary">from all walks of life</span>.
              </p>
            </div>
          </div>

          {/* bottom */}
          <div className="grid grid-cols-12 [&>*:nth-child(even)]:mt-[5rem] gap-x-[3.875rem]">
            <motion.div
              variants={slideTop}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="col-span-3 text-center"
            >
              <div className="relative h-[23.625rem] overflow-hidden rounded-xl">
                <Image
                  src="/hero/team-1.jpg"
                  fill
                  alt="team-1"
                  className="object-contain"
                />
              </div>

              <h4 className="text-primary text-[1.875rem] leading-normal font-bold mb-[0.25rem]">
                Michael Blessing
              </h4>
              <p className="text-xl">CEO & Head of Product</p>
            </motion.div>

            <motion.div
              variants={slideBottom}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="col-span-3 text-center"
            >
              <div className="relative h-[23.625rem] overflow-hidden rounded-xl">
                <Image
                  src="/hero/team-2.jpg"
                  fill
                  alt="team-1"
                  className="object-contain"
                />
              </div>

              <h4 className="text-primary text-[1.875rem] leading-normal font-bold mb-[0.25rem]">
                Michael Blessing
              </h4>
              <p className="text-xl">CEO & Head of Product</p>
            </motion.div>

            <motion.div
              variants={slideTop}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="col-span-3 text-center"
            >
              <div className="relative h-[23.625rem] overflow-hidden rounded-xl">
                <Image
                  src="/hero/team-3.jpg"
                  fill
                  alt="team-1"
                  className="object-contain"
                />
              </div>

              <h4 className="text-primary text-[1.875rem] leading-normal font-bold mb-[0.25rem]">
                Michael Blessing
              </h4>
              <p className="text-xl">CEO & Head of Product</p>
            </motion.div>

            <motion.div
              variants={slideBottom}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="col-span-3 text-center"
            >
              <div className="relative h-[23.625rem] overflow-hidden rounded-xl">
                <Image
                  src="/hero/team-1.jpg"
                  fill
                  alt="team-1"
                  className="object-contain"
                />
              </div>

              <h4 className="text-primary text-[1.875rem] leading-normal font-bold mb-[0.25rem]">
                Michael Blessing
              </h4>
              <p className="text-xl">CEO & Head of Product</p>
            </motion.div>

            {/* donate button */}
            <div className="col-span-12 mt-[8.625rem] mb-[6.4375rem]">
              <div className="donate_btn text-center mx-auto flex justify-center w-[16.5rem]">
                <CustomButtons
                  title="Doante Now"
                  btnType="submit"
                  containerStyles="
                bg-primary
                leading-none
                text-black
                text-xl
                px-[1.4375rem] py-[0.8125rem]
                rounded-2xl
                hover:bg-primary-hover"
                ></CustomButtons>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* The team end */}

      {/* our vision start */}
      <section>
        {/* our vision start */}
        {/* our vision top */}
        <div className="template mb-[2.8125rem]">
          <div className="col-span-12">
            <div className="vision_top max-w-[27.3125rem] mx-auto text-center">
              <h3 className="text-[1.875rem] text-black">OUR VISION</h3>
              <h3 className="text-tertiary mt-[1.25rem]">
                Greatness <span className="text-primary">& Excellence</span>
              </h3>
            </div>
          </div>
        </div>

        {/* our vision bottom */}
        <div className="relative bg-[#F3F3F3]">
          <div className="absolute inset-1 bg-[url('/hero/astronaut-with-moon.png')] bg-contain bg-center bg-no-repeat"></div>

          {/* bg top items */}
          <div className="relative z-10 py-[3rem]">
            <div className="template">
              <div className="grid grid-cols-12 gap-x-[1.25rem] gap-y-[0.875rem]">
                <div className="col-span-6">
                  <div className="flex justify-end bg-[#dfdfdfba]">
                    <div className="relative h-[13.5rem] w-full">
                      <Image
                        src="/hero/astronaut.png"
                        alt="astronaut"
                        fill
                        className="object-contain"
                      />
                    </div>
                  </div>
                </div>
                <div className="col-span-6">
                  <div className="flex justify-end bg-[#dfdfdfba]">
                    <div className="relative h-[13.5rem] w-full">
                      <Image
                        src="/hero/social-media-on-tablet.png"
                        alt="astronaut"
                        fill
                        className="object-contain"
                      />
                    </div>
                  </div>
                </div>
                <div className="col-span-6">
                  <div className="flex justify-end bg-[#dfdfdfba]">
                    <div className="relative h-[13.5rem] w-full">
                      
                    </div>
                  </div>
                </div>
                <div className="col-span-6">
                  <div className="flex justify-end bg-[#dfdfdfba]">
                    <div className="relative h-[13.5rem] w-full">
                      <Image
                        src="/hero/money-sack.png"
                        alt="astronaut"
                        fill
                        className="object-contain"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* our vision end */}
      </section>
      {/* our vision end */}
    </>
  );
};

export default HomePage;
