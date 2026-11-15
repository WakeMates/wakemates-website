import type { ReactNode, SVGProps } from "react";
import { cn } from "@/lib/utils";

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & { size?: number };

function icon(paths: ReactNode, displayName: string) {
  function Icon({ size = 18, className, ...props }: IconProps) {
    return (
      <svg
        viewBox="0 0 24 24"
        width={size}
        height={size}
        aria-hidden="true"
        className={cn("ico", className)}
        {...props}
      >
        {paths}
      </svg>
    );
  }
  Icon.displayName = displayName;
  return Icon;
}

export const ArrowRight = icon(<path d="M5 12h14M13 6l6 6-6 6" />, "ArrowRight");

export const Play = icon(<path d="M8 5v14l11-7z" />, "Play");

export const Bell = icon(
  <>
    <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
    <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
  </>,
  "Bell",
);

export const Music = icon(
  <>
    <path d="M9 18V5l12-2v13" />
    <circle cx="6" cy="18" r="3" />
    <circle cx="18" cy="16" r="3" />
  </>,
  "Music",
);

export const Flame = icon(
  <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.07-2.14-.22-4.05 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.15.43-2.29 1-3a2.5 2.5 0 0 0 2.5 2.5z" />,
  "Flame",
);

export const Mic = icon(
  <>
    <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3z" />
    <path d="M19 10v2a7 7 0 0 1-14 0v-2M12 19v3" />
  </>,
  "Mic",
);

export const Users = icon(
  <>
    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
  </>,
  "Users",
);

/** Small sunrise from the logo: half-sun arc with rounded rays. */
export const Sunrise = icon(
  <path d="M7 16a5 5 0 0 1 10 0M5 16H2.5M7.05 11.05 5.28 9.28M12 9V6.5M16.95 11.05l1.77-1.77M19 16h2.5M4 20h16" />,
  "Sunrise",
);

export const Moon = icon(<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9z" />, "Moon");

export const Check = icon(<path d="M20 6L9 17l-5-5" />, "Check");

export const Plus = icon(<path d="M12 5v14M5 12h14" />, "Plus");
