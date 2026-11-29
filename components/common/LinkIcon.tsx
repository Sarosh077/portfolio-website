import Link from "next/link";

type Props = {
  href: string;
  icon: React.ReactNode;
  bg?: boolean;
};

export default function LinkIcon({ href, icon, bg = true }: Props) {
  return (
    <Link
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={
        bg
          ? `w-12 h-12 rounded-full bg-black-80 flex items-center justify-center cursor-pointer hover:opacity-80 transition-opacity duration-300`
          : `w-12 h-12 rounded-full flex items-center justify-center cursor-pointer hover:opacity-80 transition-opacity duration-300`
      }
    >
      {icon}
    </Link>
  );
}
