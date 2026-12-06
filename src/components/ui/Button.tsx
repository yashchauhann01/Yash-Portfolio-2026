import React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "outline" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

interface BaseButtonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  icon?: React.ReactNode;
  iconPosition?: "left" | "right";
}

export type ButtonProps =
  | (BaseButtonProps &
      React.ButtonHTMLAttributes<HTMLButtonElement> & {
        href?: undefined;
      })
  | (BaseButtonProps &
      React.AnchorHTMLAttributes<HTMLAnchorElement> & {
        href: string;
      });

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-accent text-background font-medium hover:bg-accent-hover shadow-accent-sm hover:shadow-accent-md active:translate-y-[1px]",
  secondary:
    "bg-surface text-foreground border border-surface-border hover:bg-surface-hover hover:border-surface-border-hover active:translate-y-[1px]",
  outline:
    "bg-transparent text-accent border border-accent/40 hover:bg-accent/10 active:translate-y-[1px]",
  ghost:
    "bg-transparent text-muted hover:text-foreground hover:bg-surface-hover/60",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "text-xs px-3 py-1.5 gap-1.5 rounded-lg",
  md: "text-sm px-4 py-2 gap-2 rounded-xl",
  lg: "text-base px-6 py-3 gap-2.5 rounded-xl font-medium",
};

export function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  icon,
  iconPosition = "left",
  ...props
}: ButtonProps) {
  const commonClasses = cn(
    "inline-flex items-center justify-center transition-all duration-200 select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/50 disabled:opacity-50 disabled:pointer-events-none cursor-pointer",
    variantStyles[variant],
    sizeStyles[size],
    className
  );

  const content = (
    <>
      {icon && iconPosition === "left" && <span className="shrink-0">{icon}</span>}
      {children && <span>{children}</span>}
      {icon && iconPosition === "right" && <span className="shrink-0">{icon}</span>}
    </>
  );

  if ("href" in props && typeof props.href === "string") {
    const { href, ...linkProps } = props as React.AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };
    const isExternal = href.startsWith("http") || href.startsWith("mailto:");
    return (
      <Link
        href={href}
        className={commonClasses}
        target={isExternal && !href.startsWith("mailto:") ? "_blank" : undefined}
        rel={isExternal && !href.startsWith("mailto:") ? "noopener noreferrer" : undefined}
        {...linkProps}
      >
        {content}
      </Link>
    );
  }

  const buttonProps = props as React.ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button className={commonClasses} {...buttonProps}>
      {content}
    </button>
  );
}
