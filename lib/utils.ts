export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
