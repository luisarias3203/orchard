import { GalleryMosaic } from "../components/GalleryMosaic";
import { Typography } from "../components/Typography";
import type { GalleryContent } from "../types";

export function GalleryBlock({
  title,
  paragraph,
  calloutTitle,
  callout,
  images,
}: GalleryContent) {
  return (
    <section className="gallery">
      <div className="container">
        <div className="gallery__layout">
          <GalleryMosaic {...{ images }} />
          <article className="gallery__copy">
            <Typography
              variant="section-title"
              uppercase
              className="gallery__heading"
            >
              {title}
            </Typography>
            <Typography
              variant="body"
              color="default"
              className="gallery__paragraph"
            >
              {paragraph}
            </Typography>
            <Typography
              heading="h2"
              variant="eyebrow"
              color="accent"
              uppercase
              className="gallery__callout-title"
            >
              {calloutTitle}
            </Typography>
            <Typography variant="callout">{callout}</Typography>
          </article>
        </div>
      </div>
    </section>
  );
}
