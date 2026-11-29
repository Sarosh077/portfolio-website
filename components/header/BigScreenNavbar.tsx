import Link from "next/link";
import { NAV_LINKS } from "@/data/index";
import { usePathname } from "next/navigation";

export default function BigScreenNavbar() {
  const path = usePathname();
  return (
    <div className="hidden lg:flex items-center gap-10">
      {NAV_LINKS?.map(({ link, name }, idx) => {
        const isActive = path === link;

        return (
          <Link
            key={idx}
            href={link}
            className={`font-medium transition-opacity duration-300 
              ${isActive ? "text-off-white" : "text-off-white hover:opacity-70"}`}
          >
            {name}
          </Link>
        );
      })}
    </div>
  );
}
