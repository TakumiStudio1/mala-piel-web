import Link from "next/link";
import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/cn";

const base =
  "font-label inline-flex items-center justify-center gap-2 text-[0.72rem] px-6 py-3.5 rounded-[var(--radius-md)] transition-colors duration-[var(--duration-micro)] ease-[var(--ease-scar)] disabled:opacity-40 disabled:pointer-events-none min-h-11";

const variants = {
  primary: "bg-[var(--color-granate)] text-[var(--color-hueso)] hover:bg-[var(--color-granate-bright)]",
  inverse: "bg-[var(--color-hueso)] text-[var(--color-carbon)] hover:bg-white",
  outline:
    "border border-current bg-transparent hover:bg-[var(--color-carbon)] hover:text-[var(--color-hueso)]",
  "outline-inverse":
    "border border-current bg-transparent hover:bg-[var(--color-hueso)] hover:text-[var(--color-carbon)]",
  ghost: "bg-transparent underline underline-offset-4 decoration-[0.5px] px-1 py-1 min-h-0",
};

type Variant = keyof typeof variants;

interface CommonProps {
  variant?: Variant;
  fullWidth?: boolean;
  className?: string;
}

type ButtonProps = CommonProps &
  ComponentPropsWithoutRef<"button"> & { href?: undefined };

type LinkProps = CommonProps &
  ComponentPropsWithoutRef<typeof Link> & { href: string };

export function Button(props: ButtonProps | LinkProps) {
  const { variant = "primary", fullWidth, className, ...rest } = props;
  const classes = cn(base, variants[variant], fullWidth && "w-full", className);

  if ("href" in rest && rest.href) {
    const { href, ...linkRest } = rest as LinkProps;
    return <Link href={href} className={classes} {...linkRest} />;
  }

  const { type = "button", ...buttonRest } = rest as ButtonProps;
  return <button type={type} className={classes} {...buttonRest} />;
}
