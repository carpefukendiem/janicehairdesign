type SectionLabelProps = {
  children: string;
  className?: string;
};

export function SectionLabel({
  children,
  className = "",
}: SectionLabelProps) {
  return (
    <p
      className={`text-xs font-bold uppercase tracking-[0.22em] text-gold ${className}`}
    >
      {children}
    </p>
  );
}
