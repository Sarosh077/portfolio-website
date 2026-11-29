import { CAPABILITIES } from "@/data";
import AboutMe from "../home/AboutMe";

export default function Capabilities() {
  return (
    <div className="flex flex-col gap-10">
      <AboutMe page="about" />

      <div className="px-3 lg:px-30 py-10 flex flex-col lg:flex-row justify-start lg:justify-between gap-3">
        <h2 className="text-[76px] text-white font-bebas-neue leading-[100%] uppercase flex-1">
          {CAPABILITIES.title}
        </h2>

        <div className="flex-1">
          <p className="text-lg text-off-white leading-[150%] m-0">
            {CAPABILITIES.description}
          </p>

          <div className="flex flex-wrap items-center gap-3 mt-10">
            {CAPABILITIES.skills.map((skill, index) => (
              <span
                key={index}
                className="px-10 py-5 border border-dark-gray rounded-[100px] text-white font-bold uppercase leading-[100%]"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
