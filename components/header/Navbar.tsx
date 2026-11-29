"use client";
import { HiOutlineMenuAlt4 } from "react-icons/hi";
import { useState } from "react";
import MobileNavbar from "./MobileNavbar";
import BigScreenNavbar from "./BigScreenNavbar";
import Link from "next/link";
import { PERSONAL_INFO } from "@/data/index";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <>
      <div className="bg-black px-10 py-5 flex justify-between items-center sticky top-0 z-50">
        <Link
          href="/"
          className="text-[32px] text-off-white uppercase font-bebas-neue"
        >
          {PERSONAL_INFO.name}
        </Link>

        <div>
          <button
            className="flex flex-col items-center lg:hidden"
            onClick={toggleMenu}
          >
            <HiOutlineMenuAlt4 size={32} className="text-off-white" />
          </button>

          <BigScreenNavbar />
        </div>
      </div>

      <MobileNavbar open={isOpen} onClose={toggleMenu} />
    </>
  );
}
