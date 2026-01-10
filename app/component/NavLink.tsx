"use client";
import React from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";

interface NavLinkProps {
  link: {
    url: string;
    title: string;
  };
}

const NavLink = ({ link }: NavLinkProps) => {
  const pathName = usePathname();
  const isActive = pathName === link.url;
  return (
    <div className="">
      <Link
        href={link.url}
        className={`
          transition-colors duration-200
          ${isActive ? "text-primary" : "text-white hover:text-primary"}
        `}
      >
        {link.title}
      </Link>
    </div>
  );
};

export default NavLink;
