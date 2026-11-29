import { NAV_LINKS } from "@/data/index";
import { IoCloseOutline } from "react-icons/io5";
import Link from "next/link";
import { usePathname } from "next/navigation";

type Props = {
  open: boolean;
  onClose: () => void;
};

export default function MobileNavbar({ open, onClose }: Props) {
  const path = usePathname();

  const handleClose = () => {
    onClose();
  };

  if (!open) return null;

  return (
    <div className="fixed top-0 right-0 left-0 bottom-0 inset-0 z-50 bg-[rgba(255,255,255,0.1)] flex justify-end">
      <div className="min-w-75 bg-black h-screen p-3">
        <div className="flex justify-end items-center">
          <button className="text-off-white" onClick={handleClose}>
            <IoCloseOutline size={35} />
          </button>
        </div>

        <div className="flex flex-col gap-5">
          {NAV_LINKS?.map(({ link, name }, index) => {
            const isActive = path === link;

            return (
              <div key={index}>
                <Link
                  href={link}
                  className={`text-lg font-medium transition-opacity duration-300 
                    ${isActive ? "text-off-white" : "text-off-white hover:opacity-70"}`}
                >
                  {name}
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
