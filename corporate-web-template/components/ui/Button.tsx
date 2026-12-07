import Link from "next/link";
import type { ReactNode } from "react";

type ButtonProps = {
  children?: ReactNode;
  href?: string;
  type?: "button" | "submit";
  variant?: "primary" | "secondary" | "outline" | "circle-icon";
  icon?: ReactNode; 
  className?: string;
  onClick?: () => void;
};

export default function Button({
  children,
  href,
  type = "button",
  variant = "primary",
  icon,
  className = "",
  onClick,
}: ButtonProps) {
  const baseStyles =
    "inline-flex items-center justify-center text-sm font-medium transition-all duration-300";

  const variantStyles = {
    primary: "px-6 py-3 bg-slate-900 text-white hover:bg-slate-800",
    secondary: "px-6 py-3 bg-slate-100 text-slate-900 hover:bg-slate-200",
    outline:
      "px-6 py-3 border border-slate-300 bg-transparent text-slate-900 hover:bg-slate-100",
    "circle-icon":
      "h-10 w-10 rounded-full border border-orange-500/30 bg-orange-500/10 text-orange-600 hover:rotate-45 hover:border-orange-400",
  };

  const styles = `${baseStyles} ${variantStyles[variant]} ${className}`;

  const content = (
    <>
      {children}
      {icon && <span className="inline-flex items-center">{icon}</span>}
    </>
  );

  if (href) {
    return (
      <Link href={href} className={styles}>
        {content}
      </Link>
    );
  }

  return (
    <button type={type} className={styles} onClick={onClick}>
      {content}
    </button>
  );
}