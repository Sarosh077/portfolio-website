"use client";

import AppButton from "../common/AppButton";
import { GoDotFill } from "react-icons/go";
import { FaLinkedinIn } from "react-icons/fa";
import { IoLogoGithub } from "react-icons/io";
import LinkIcon from "../common/LinkIcon";
import { PERSONAL_INFO } from "@/data/index";

export default function HeroSection() {
  return (
    <div className={`lg:h-[calc(100vh-80px)] px-3 lg:px-30 py-10`}>
      <div className="h-full flex flex-col lg:flex-row gap-5">
        <div className="flex-1 flex lg:items-center">
          <div>
            <h1 className="text-[101px] text-white font-bebas-neue leading-[90%]">
              Hi, I'm <br /> {PERSONAL_INFO.name}.
            </h1>
            <p className="text-lg text-off-white m-0 mt-3">
              {PERSONAL_INFO.shortBio}
            </p>

            <div className="flex items-center gap-4 mt-5">
              <AppButton
                variant="primary"
                iconEnd={<GoDotFill size={20} />}
                onClick={() => (window.location.href = "#contact")}
              >
                Contact Me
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
          </div>
        </div>

        <div className="flex-1 flex justify-end">
          <img
            src={PERSONAL_INFO.profileImage}
            alt="Profile Image"
            className="max-w-full h-full rounded-2xl object-cover"
          />
        </div>
      </div>
    </div>
  );
}
