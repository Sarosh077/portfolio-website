import Separator from "@/components/common/Separator";
import { PROJECTS } from "@/data";

export default function FeaturedProjects() {
  return (
    <div className="px-3 lg:px-30 py-10" id="work">
      <h2 className="text-[76px] text-white font-bebas-neue leading-[100%]">
        Featured Projects
      </h2>

      <p className="text-lg text-white m-0 mt-3">
        Here are some of the selected projects that showcase my experience.
      </p>

      <div className="mt-10 flex flex-col gap-8">
        {PROJECTS.map((project, index) => (
          <div key={index}>
            <h3 className="text-[32px] text-white font-semibold">
              {project.title}
            </h3>
            <p className="text-white text-lg m-0 mt-2">{project.description}</p>

            <div className="mt-5">
              <p className="text-white font-semibold uppercase">Project Info</p>

              <Separator my="16px" />

              <div className="flex justify-between items-center gap-5">
                <p className="text-white font-medium">Year</p>
                <p className="text-off-white font-medium text-end">
                  {project.projectInfo.year}
                </p>
              </div>

              <Separator my="16px" />

              <div className="flex justify-between items-center gap-5">
                <p className="text-white font-medium">Role</p>
                <p className="text-off-white font-medium text-end">
                  {project.projectInfo.role}
                </p>
              </div>

              <Separator my="16px" />

              <div className="flex justify-between items-center gap-5">
                <p className="text-white font-medium">Technologies</p>
                <p className="text-off-white font-medium text-end">
                  {project.projectInfo.technologies.join(", ")}
                </p>
              </div>

              <Separator my="16px" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
