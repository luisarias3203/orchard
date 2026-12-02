import { useEffect, useRef, useState } from "react";
import { Image } from "./Image";
import type { GalleryMosaicProps } from "../types";

export function GalleryMosaic({ images }: GalleryMosaicProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const [selectedImage, setSelectedImage] = useState<
    GalleryMosaicProps["images"][number] | null
  >(null);
  const [selectedImageAspectRatio, setSelectedImageAspectRatio] = useState<
    number | null
  >(null);

  const openImage = (
    image: GalleryMosaicProps["images"][number],
    aspectRatio: number,
    trigger: HTMLButtonElement,
  ) => {
    triggerRef.current = trigger;
    setSelectedImage(image);
    setSelectedImageAspectRatio(aspectRatio);
  };

  useEffect(() => {
    const dialog = dialogRef.current;

    if (selectedImage && dialog && !dialog.open) {
      dialog.showModal();
      dialog.focus();
    }
  }, [selectedImage]);

  useEffect(() => {
    if (!selectedImage) {
      return;
    }

    const scrollY = window.scrollY;
    const { overflow, position, top, width } = document.body.style;

    document.body.style.position = "fixed";
    document.body.style.top = `-${scrollY}px`;
    document.body.style.width = "100%";
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.position = position;
      document.body.style.top = top;
      document.body.style.width = width;
      document.body.style.overflow = overflow;
      window.scrollTo(0, scrollY);
    };
  }, [selectedImage]);

  return (
    <>
      <div className="gallery__images">
        {images.map(({ src, ...imageProps }) => {
          const imageName = src.replace(/^.*\//, "").replace(/\.[^.]+$/, "");
          const image = { ...imageProps, src };

          return (
            <figure
              className={`gallery__figure gallery__figure--${imageName}`}
              key={src}
            >
              <button
                className="gallery__image-button"
                type="button"
                onClick={(event) => {
                  const imageElement = event.currentTarget.querySelector("img");

                  if (imageElement) {
                    openImage(
                      image,
                      imageElement.naturalWidth / imageElement.naturalHeight,
                      event.currentTarget,
                    );
                  }
                }}
              >
                <Image {...image} className="gallery__image" />
              </button>
            </figure>
          );
        })}
      </div>
      {selectedImage && (
        <dialog
          aria-label="Image preview"
          className="gallery__dialog"
          style={
            selectedImageAspectRatio !== null
              ? {
                  aspectRatio: selectedImageAspectRatio,
                  height: "auto",
                  width: `min(80vw, calc(min(80vh, 700px) * ${selectedImageAspectRatio}))`,
                }
              : undefined
          }
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              dialogRef.current?.close();
            }
          }}
          onCancel={(event) => {
            event.preventDefault();
            dialogRef.current?.close();
          }}
          onKeyDown={(event) => {
            if (event.key === "Escape") {
              dialogRef.current?.close();
            }
          }}
          onClose={() => {
            setSelectedImage(null);
            setSelectedImageAspectRatio(null);
            triggerRef.current?.focus();
            triggerRef.current = null;
          }}
          ref={dialogRef}
          tabIndex={-1}
        >
          <button
            aria-label="Close image preview"
            className="gallery__dialog-close"
            onClick={() => dialogRef.current?.close()}
            type="button"
          >
            <svg
              aria-hidden="true"
              fill="none"
              height="24"
              viewBox="0 0 24 24"
              width="24"
            >
              <path
                d="M5 5l14 14M19 5L5 19"
                stroke="currentColor"
                strokeLinecap="round"
                strokeWidth="2"
              />
            </svg>
          </button>
          <Image {...selectedImage} className="gallery__dialog-image" />
        </dialog>
      )}
    </>
  );
}
