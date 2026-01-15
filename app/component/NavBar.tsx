"use client";
import CustomButtons from "./CustomButtons";
import NavLink from "./NavLink";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { useState } from "react";
const links = [
  { url: "/", title: "Home" },
  { url: "/purpose", title: "Our Purpose" },
  { url: "/portfolio", title: "About" },
  { url: "/contact", title: "Contact" },
];

const NavBar = () => {
  const [open, setOpen] = useState(false);

  const topVariants = {
    closed: {
      rotate: 0,
    },
    opened: {
      rotate: 45,
      backgroundColor: "rgb(255, 255, 255)",
    },
  };

  const centerVariants = {
    closed: {
      opacity: 1,
    },
    opened: {
      opacity: 0,
    },
  };
  const bottomVariants = {
    closed: {
      rotate: 0,
    },
    opened: {
      rotate: -45,
      backgroundColor: "rgb(255, 255, 255)",
    },
  };

  const listVariants = {
    closed: {
      x: "100vw",
    },
    opened: {
      x: 0,
      transition: {
        when: "beforeChildren",
        staggerChildren: 0.2,
      },
    },
  };

  const listItemVariants = {
    closed: {
      x: -10,
      opacity: 0,
    },
    opened: {
      x: 0,
      opacity: 1,
    },
  };
  return (
    
    <nav className="template absolute top-0 left-0 z-50 w-full pt-[1.1875rem]">
      <div className="grid grid-cols-12 w-full">
        {/* logo */}
        <div className="col-span-6 lg:col-span-4">
          <Link href="./" className="flex lg:justify-between items-center">
            <Image src="/logo.png" alt="Logo" width={76} height={77} />
            <p className="lg:pg-22 font-bold lg:text-lg">Wealth Transfer Coin</p>
          </Link>
        </div>

        {/* navabr */}
        <div className="hidden col-span-8 lg:flex justify-end items-center">
          <div className="flex space-x-[2.375rem] mr-[1rem] xl:mr-[2rem]">
            {links.map((link) => (
              <NavLink link={link} key={link.title} />
            ))}
          </div>

          {/* btn container start */}
          <div className="flex">
            {/* login btn */}
            <div>
              <CustomButtons
                title="White Paper"
                btnType="submit"
                containerStyles="
                   bg-[#476E93]
                   leading-none
                   text-white
                   text-lg
                   px-[1.4375rem] py-[0.8125rem]
                   rounded-2xl
                   hover:bg-primary-hover"
                handleClick={() => {}}
              />
            </div>
          </div>
          {/* btn container end */}
        </div>

        {/* responsive menu start */}
        <div className="lg:hidden col-span-6 flex justify-end items-center mr-5">
          <button
            className="w-10 h-8 flex flex-col justify-between z-50 relative cursor-pointer md:mt-5 "
            onClick={() => setOpen(!open)}
          >
            <motion.div
              variants={topVariants}
              animate={open ? "opened" : "closed"}
              className="w-10 h-1 bg-[#E2A401] rounded origin-left"
            ></motion.div>
            <motion.div
              variants={centerVariants}
              animate={open ? "opened" : "closed"}
              className="w-10 h-1 bg-[#E2A401] rounded"
            ></motion.div>
            <motion.div
              variants={bottomVariants}
              animate={open ? "opened" : "closed"}
              className="w-10 h-1 bg-[#E2A401] rounded origin-left"
            ></motion.div>
          </button>
          {open && (
            <motion.div
              variants={listVariants}
              initial="closed"
              animate="opened"
              className="absolute z-10 top-0 left-0 w-screen h-screen bg-primary text-white flex flex-col items-center justify-center gap-8 text-4xl"
            >
              {links.map((link) => (
                <motion.div
                  variants={listItemVariants}
                  className=""
                  key={link.title}
                >
                  <Link href={link.url}>{link.title}</Link>
                </motion.div>
              ))}

              {/* btn container start */}
              <div className="flex">
                {/* white paper btn */}
                <div>
                  <CustomButtons
                    title="White Paper"
                    btnType="submit"
                    containerStyles="
                   bg-[#476E93]
                   leading-none
                   text-white
                   text-lg
                   px-[1.4375rem] py-[0.8125rem]
                   rounded-2xl
                   hover:bg-primary-hover"
                    handleClick={() => {}}
                  />
                </div>
              </div>
              {/* btn container end */}
            </motion.div>
          )}
        </div>
        {/* responsive menu end */}
      </div>
    </nav>
  );
};

export default NavBar;
