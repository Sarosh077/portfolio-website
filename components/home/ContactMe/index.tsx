"use client";

import Link from "next/link";
import LinkIcon from "../../common/LinkIcon";
import { FaLinkedinIn } from "react-icons/fa";
import { IoLogoGithub } from "react-icons/io";
import ContactForm from "./ContactForm";
import { PERSONAL_INFO } from "@/data";

export default function ContactMe() {
  const handleResumeClick = () => {
    window.open(PERSONAL_INFO.resumeLink, "_blank");
  };

  return (
    <div
      className="px-3 lg:px-30 py-10 flex flex-col lg:flex-row justify-start lg:justify-between gap-3"
      id="contact"
    >
      <div className="flex-1">
        <h2 className="text-[76px] text-white font-bebas-neue leading-[100%] uppercase">
          Let's connect
        </h2>

        <div className="mt-3 flex items-center gap-1">
          <p className="text-lg text-off-white leading-[150%] m-0">
            Say hello at
          </p>
          <Link
            href={PERSONAL_INFO.emailLink}
            className="text-lg text-white leading-[150%] underline underline-offset-[6px] decoration-primary"
          >
            {PERSONAL_INFO.emailLink.replace("mailto:", "")}
          </Link>
        </div>

        <div className="mt-3 flex items-center gap-1">
          <p className="text-lg text-off-white leading-[150%] m-0">
            For more info, here’s my
          </p>
          <p
            className="text-lg text-white leading-[150%] underline underline-offset-[6px] decoration-primary cursor-pointer"
            onClick={handleResumeClick}
          >
            resume
          </p>
        </div>

        <div className="flex items-center gap-4 mt-5">
          <LinkIcon
            href={PERSONAL_INFO.linkedinLink}
            icon={<FaLinkedinIn size={32} color="d3e97a" />}
            bg={false}
          />

          <LinkIcon
            href={PERSONAL_INFO.githubLink}
            icon={<IoLogoGithub size={32} color="d3e97a" />}
            bg={false}
          />
        </div>
      </div>

      <ContactForm />
    </div>
  );
}
