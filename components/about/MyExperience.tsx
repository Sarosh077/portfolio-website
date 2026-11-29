import { MY_EXPERIENCE } from "@/data";

export default function MyExperience() {
  return (
    <div className="px-3 lg:px-30 py-10 flex flex-col lg:flex-row justify-start lg:justify-between gap-3">
      <h2 className="text-[76px] text-white font-bebas-neue leading-[100%] uppercase flex-1">
        {MY_EXPERIENCE.title}
      </h2>

      <div className="flex-1 flex flex-col gap-12">
        {MY_EXPERIENCE.experiences.map((exp, ind) => (
          <div key={ind}>
            <div className="flex justify-between items-center gap-2.5">
              <h3 className="text-2xl text-white font-medium leading-[130%]">
                {exp.jobTitle}
              </h3>

              <p className="text-lg text-off-white leading-[150%] m-0">
                {exp.startDate} - {exp.endDate || "Present"}
              </p>
            </div>

            {exp.company && (
              <p className="text-lg font-semibold text-primary leading-[160%] capitalize m-0 mt-2">
                {exp.company}
              </p>
            )}

            <ul className="flex flex-col gap-2.5 mt-5 list-disc pl-5 marker:text-white">
              {exp.points.map((pt, idx) => (
                <li
                  key={idx}
                  className="text-lg text-off-white m-0 leading-[150%]"
                >
                  {pt}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
