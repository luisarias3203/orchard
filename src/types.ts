import type { ReactNode } from "react";

export interface ImageContent {
  src: string;
  alt: string;
}

export interface CardContent {
  id: string;
  title: string;
  description: string;
  image: ImageContent;
}

export interface CardsContent {
  title: string;
  items: CardContent[];
}

export interface GalleryContent {
  title: string;
  paragraph: string;
  calloutTitle: string;
  callout: string;
  images: ImageContent[];
}

export interface PageContent {
  cards: CardsContent;
  gallery: GalleryContent;
}

export interface ImageProps extends ImageContent {
  className: string;
}

export interface GalleryMosaicProps {
  images: ImageContent[];
}

export type TypographyVariant =
  | "section-title"
  | "card-title"
  | "body"
  | "eyebrow"
  | "callout";

export type TypographyColor = "default" | "muted" | "accent";
export type TypographyHeading = "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
export type TypographyTag = TypographyHeading | "p";

export interface TypographyProps {
  variant: TypographyVariant;
  heading?: TypographyHeading;
  color?: TypographyColor;
  uppercase?: boolean;
  className?: string;
  children: ReactNode;
}
