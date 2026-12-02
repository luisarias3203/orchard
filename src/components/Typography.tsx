import type {
  TypographyProps,
  TypographyTag,
  TypographyVariant,
} from "../types";

const defaultTags: Record<TypographyVariant, TypographyTag> = {
  "section-title": "h1",
  "card-title": "h2",
  body: "p",
  eyebrow: "h3",
  callout: "p",
};

export function Typography({
  variant,
  heading,
  color = "default",
  uppercase = false,
  className = "",
  children,
}: TypographyProps) {
  const Element = heading ?? defaultTags[variant];
  const classes = [
    "typography",
    `typography--${variant}`,
    `typography--color-${color}`,
    uppercase && "typography--uppercase",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return <Element className={classes}>{children}</Element>;
}
