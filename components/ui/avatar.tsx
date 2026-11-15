import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";

type AvatarProps = {
  initials: string;
  size: number;
  /** Any CSS color, usually a brand token like `var(--orange)`. */
  color: string;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
};

export function Avatar({ initials, size, color, className, style, children }: AvatarProps) {
  return (
    <span
      className={cn("avatar", className)}
      style={{ width: size, height: size, background: color, ...style }}
    >
      {initials}
      {children}
    </span>
  );
}
