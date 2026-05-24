interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  align?: "left" | "center" | "right";
  className?: string;
}

export const SectionHeading = ({ title, subtitle, align = "center", className = "" }: SectionHeadingProps) => {
  const alignmentClass = {
    left: "text-left",
    center: "text-center mx-auto flex flex-col items-center",
    right: "text-right ml-auto",
  }[align];

  return (
    <div className={`mb-16 ${alignmentClass} ${className}`}>
      {subtitle && (
        <span className="text-primary font-medium tracking-[0.2em] uppercase text-sm mb-3 block">
          {subtitle}
        </span>
      )}
      <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-6">
        {title}
      </h2>
      <div className="w-24 h-1 bg-secondary rounded-full" />
    </div>
  );
};
