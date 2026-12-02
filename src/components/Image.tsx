import type { ImageProps } from "../types";

export function Image({ className, ...image }: ImageProps) {
  return <img {...image} className={className} />;
}
