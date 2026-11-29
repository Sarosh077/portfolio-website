interface AppButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary";
  iconStart?: React.ReactNode;
  iconEnd?: React.ReactNode;
  children: React.ReactNode;
}

function AppButton({
  variant = "primary",
  iconStart,
  iconEnd,
  children,
  className,
  ...props
}: AppButtonProps) {
  const BtnClass = `px-5 py-3 flex justify-center items-center gap-2 text-[13px] 
  font-bold tracking-[.2em] uppercase cursor-pointer rounded-[100px]
  ${
    variant === "primary"
      ? "bg-primary text-black hover:opacity-80 transition-all duration-300 ease-in-out"
      : "text-black border border-black"
  }
  ${className ?? ""}`;

  return (
    <button className={BtnClass} {...props}>
      {iconStart}
      {children}
      {iconEnd}
    </button>
  );
}

export default AppButton;
