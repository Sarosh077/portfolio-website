"use client";

import { ABOUT_ME_INFO } from "@/data";
import Link from "next/link";
import AppButton from "../common/AppButton";
import { GoDotFill } from "react-icons/go";
import { FaLinkedinIn } from "react-icons/fa";
import { IoLogoGithub } from "react-icons/io";
import LinkIcon from "../common/LinkIcon";
import { PERSONAL_INFO } from "@/data/index";

type Props = {
  page: "home" | "about";
};

export default function AboutMe({ page }: Props) {
  const handleResumeClick = () => {
    window.open(PERSONAL_INFO.resumeLink, "_blank");
  };

  return (
    <div className="px-3 lg:px-30 py-10 flex flex-col lg:flex-row justify-start lg:justify-between gap-3">
      <h2 className="text-[101px] text-white font-bebas-neue leading-[90%] uppercase flex-1">
        About Me
      </h2>

      <div className="flex-1/5">
        <p className="text-[32px] text-white font-medium m-0 leading-[140%]">
          {ABOUT_ME_INFO.title}
        </p>

        <p className="text-lg text-off-white leading-[150%] m-0 mt-3 mb-5">
          {ABOUT_ME_INFO.description}
        </p>

        {page === "home" && (
          <Link
            href="/about"
            className="text-base text-primary font-bold underline uppercase hover:text-primary/80 transition-colors duration-300"
          >
            More about me
          </Link>
        )}

        {page === "about" && (
          <div className="flex items-center gap-4">
            <AppButton
              variant="primary"
              iconEnd={<GoDotFill size={20} />}
              onClick={handleResumeClick}
            >
              Donwload Resume
            </AppButton>

            <LinkIcon
              href={PERSONAL_INFO.linkedinLink}
              icon={<FaLinkedinIn size={20} color="d3e97a" />}
            />

            <LinkIcon
              href={PERSONAL_INFO.githubLink}
              icon={<IoLogoGithub size={20} color="d3e97a" />}
            />
          </div>
        )}
      </div>
    </div>
  );
}
