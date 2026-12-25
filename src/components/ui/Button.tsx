import { soft } from "@/lib/soft";
import Link from "next/link";

type Props = {
  href: string;
  children: string;
  variant?: "primary" | "secondary" | "light" | "outline-light" | "white";
  size?: "md" | "lg";
  className?: string;
};

export function Arrow({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" className={`arrow ${className}`}>
      <path d="M1.5 8h12M9 3.5 13.5 8 9 12.5" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Button({ href, children, variant = "primary", size = "md", className = "" }: Props) {
  const sizes = size === "lg" ? "min-h-14 px-7 text-[1.0625rem]" : "min-h-11 px-5 text-[0.9375rem]";
  const tone = { primary: "btn-brand", secondary: "btn-line", light: "btn-accent", "outline-light": "btn-line-light", white: "btn-white" }[variant];
  const cls = `btn ${tone} ${sizes} ${className}`;
  return href.startsWith("http") ? (
    <a href={href} className={cls} target="_blank" rel="noreferrer">
      {children}
    </a>
  ) : (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}

export function TextLink({ href, children, className = "" }: { href: string; children: React.ReactNode; className?: string }) {
  return (
    <Link href={href} className={`link-arrow ${className}`}>
      <span>{children}</span>
      <Arrow />
    </Link>
  );
}

/** Text that may wrap between words but never at a hyphen inside one. */
export function Unbroken({ children }: { children: string }) {
  return children.split(" ").map((w, i) => (
    <span key={i}>
      {i ? " " : null}
      <span className={w.includes("-") && w.length < 16 ? "whitespace-nowrap" : undefined}>{soft(w)}</span>
    </span>
  ));
}
