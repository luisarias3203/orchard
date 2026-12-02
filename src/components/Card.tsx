import { Image } from "./Image";
import { Typography } from "./Typography";
import type { CardContent } from "../types";

export function Card({ id, title, image, description }: CardContent) {
  return (
    <>
      <Image {...image} className="card__image" />
      <div className="card__copy">
        <Typography
          heading="h3"
          variant="card-title"
          uppercase={id === "red"}
          className="card__title"
        >
          {title}
        </Typography>
        <Typography variant="body" color="default">
          {description}
        </Typography>
      </div>
    </>
  );
}
