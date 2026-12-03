import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const base =
  "group inline-flex items-center justify-center gap-2 font-display font-semibold uppercase tracking-[0.08em] text-[13px] transition-colors duration-200 ease-out-quart disabled:opacity-60 disabled:cursor-not-allowed whitespace-nowrap";

const variants = {
  primary: "bg-gold-500 text-ink hover:bg-gold-400",
  blue: "bg-brand-600 text-white hover:bg-brand-500",
  dark: "bg-charcoal-900 text-white hover:bg-charcoal-700",
  outlineLight: "border border-white/40 text-white hover:bg-white hover:text-ink",
  outlineDark: "border border-charcoal-900/25 text-ink hover:bg-charcoal-900 hover:text-white",
  whatsapp: "bg-[#1f9d55] text-white hover:bg-[#178a49]",
  ghost: "text-brand-600 hover:text-brand-800 px-0",
};

const sizes = {
  sm: "h-10 px-4",
  md: "h-12 px-6",
  lg: "h-14 px-8",
};

export default function Button({
  as = "a",
  variant = "primary",
  size = "md",
  arrow = false,
  icon: Icon,
  className = "",
  children,
  ...props
}) {
  // `to` renders an internal router link; `href` a normal link
  const Tag = props.to ? Link : as;
  const sizeClass = variant === "ghost" ? "h-auto" : sizes[size];
  return (
    <Tag className={`${base} ${variants[variant]} ${sizeClass} ${className}`} {...props}>
      {Icon && <Icon aria-hidden="true" className="h-[18px] w-[18px]" strokeWidth={2} />}
      <span>{children}</span>
      {arrow && (
        <ArrowRight
          aria-hidden="true"
          className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
        />
      )}
    </Tag>
  );
}
