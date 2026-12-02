import type { ImageProps } from "../types";

export function Image({ className, src, ...image }: ImageProps) {
  const imageSrc = `${import.meta.env.BASE_URL}${src.replace(/^\/+/, '')}`;

  return <img {...image} src={imageSrc} className={className} />;
}
