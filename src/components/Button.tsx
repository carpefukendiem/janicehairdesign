import type { ReactNode } from "react";

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary-blush" | "primary-gold" | "outline-gold";
  className?: string;
  onClick?: () => void;
};

const variants = {
  "primary-blush":
    "border-blush bg-blush text-charcoal hover:border-[#B56F76] hover:bg-[#B56F76]",
  "primary-gold":
    "border-gold bg-gold text-charcoal hover:border-[#A8753C] hover:bg-[#A8753C]",
  "outline-gold":
    "border-gold bg-transparent text-charcoal hover:bg-gold hover:text-white",
};

export function Button({
  href,
  children,
  variant = "primary-blush",
  className = "",
  onClick,
}: ButtonProps) {
  return (
    <a
      href={href}
      onClick={onClick}
      className={`inline-flex min-h-12 items-center justify-center rounded-full border px-6 py-3 text-center text-xs font-bold uppercase tracking-[0.13em] transition-colors duration-200 ${variants[variant]} ${className}`}
    >
      {children}
    </a>
  );
}
