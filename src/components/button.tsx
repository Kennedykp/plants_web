import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";

type ButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "dark";
  className?: string;
};

export function MagneticLink({
  href,
  children,
  variant = "primary",
  className = ""
}: ButtonProps) {
  const styles = {
    primary:
      "bg-[var(--amber)] text-[#101511] shadow-[0_18px_50px_rgba(217,155,61,0.28)]",
    secondary:
      "border border-[var(--line)] bg-[color-mix(in_srgb,var(--surface)_78%,transparent)] text-[var(--foreground)]",
    dark: "bg-[var(--forest)] text-[var(--background)] shadow-[0_22px_60px_rgba(16,38,27,0.22)]"
  };

  return (
    <Link
      href={href}
      className={`group inline-flex items-center gap-4 rounded-full px-5 py-2.5 text-sm font-medium active:scale-[0.98] ${styles[variant]} ${className}`}
    >
      <span>{children}</span>
      <span className="grid size-8 place-items-center rounded-full bg-black/8 text-current transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-1 group-hover:-translate-y-0.5 group-hover:scale-105 dark:bg-white/10">
        <ArrowRight size={15} weight="bold" />
      </span>
    </Link>
  );
}
