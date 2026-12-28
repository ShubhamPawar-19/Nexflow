import { Workflow } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

type BrandLogoProps = {
  href?: string;
  size?: "sm" | "md" | "lg";
  showText?: boolean;
  className?: string;
};

const sizeStyles = {
  sm: {
    badge: "size-7 rounded-lg",
    icon: "size-4",
    text: "text-base",
  },
  md: {
    badge: "size-8 rounded-lg",
    icon: "size-4.5",
    text: "text-lg",
  },
  lg: {
    badge: "size-9 rounded-xl",
    icon: "size-5",
    text: "text-xl",
  },
};

export function BrandLogo({
  href = "/",
  size = "md",
  showText = true,
  className,
}: BrandLogoProps) {
  const styles = sizeStyles[size];

  const content = (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <span
        className={cn(
          "flex shrink-0 items-center justify-center bg-primary text-primary-foreground shadow-xs",
          styles.badge,
        )}
      >
        <Workflow className={styles.icon} strokeWidth={2.25} />
      </span>
      {showText && (
        <span
          className={cn(
            "font-semibold tracking-tight text-foreground",
            styles.text,
          )}
        >
          Nex<span className="text-primary">Flow</span>
        </span>
      )}
    </span>
  );

  if (!href) {
    return content;
  }

  return (
    <Link
      href={href}
      prefetch
      className="inline-flex items-center rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      {content}
    </Link>
  );
}
