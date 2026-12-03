import { useRef, useState } from "react";
import type { GalleryImage } from "../../types/project";
import { publicAssetUrl } from "../../utils/publicAssetUrl";
import { ImagePlaceholder } from "./ImagePlaceholder";

export function ProjectGallery({ images }: { images: GalleryImage[] }) {
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [failed, setFailed] = useState<Record<number, boolean>>({});

  if (!images.length) return null;

  const move = (direction: number) => {
    const next = (active + direction + images.length) % images.length;
    track.current?.children[next]?.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
      inline: "start",
    });
    setActive(next);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      move(-1);
    }
    if (event.key === "ArrowRight") {
      event.preventDefault();
      move(1);
    }
  };

  const handleScroll = (event: React.UIEvent<HTMLDivElement, UIEvent>) => {
    const el = event.currentTarget;
    const slide = el.querySelector<HTMLElement>(".gallery-slide");
    if (slide)
      setActive(
        Math.min(
          images.length - 1,
          Math.round(el.scrollLeft / (slide.offsetWidth + 16)),
        ),
      );
  };

  return (
    <section className="gallery" aria-label="Галерея проекта">
      <h3 className="gallery-heading">Галерея</h3>
      <div className="gallery-frame">
        <div
          className="gallery-track"
          ref={track}
          tabIndex={0}
          aria-label="Скриншоты проекта"
          onKeyDown={handleKeyDown}
          onScroll={handleScroll}
        >
          {images.map((image, index) => (
            <figure className="gallery-slide" key={`${image.src}-${index}`}>
              <div className="gallery-image-frame">
                {failed[index] ? (
                  <ImagePlaceholder
                    label={image.alt || "Изображение не загружено"}
                  />
                ) : (
                  <img
                    src={publicAssetUrl(image.src)}
                    alt={image.alt}
                    loading={index === 0 ? "eager" : "lazy"}
                    decoding="async"
                    onError={() =>
                      setFailed((current) => ({ ...current, [index]: true }))
                    }
                  />
                )}
              </div>

              {image.caption && <figcaption>{image.caption}</figcaption>}
            </figure>
          ))}
        </div>
      </div>
      <div className="gallery-controls">
        <span className="gallery-caption">
          {images[active]?.caption ?? images[active]?.alt}
        </span>
        <div className="gallery-nav">
          <button
            type="button"
            onClick={() => move(-1)}
            aria-label="Предыдущий скриншот"
          >
            ‹
          </button>
          <span className="gallery-count" aria-live="polite">
            {active + 1} / {images.length}
          </span>
          <button
            type="button"
            onClick={() => move(1)}
            aria-label="Следующий скриншот"
          >
            ›
          </button>
        </div>
      </div>
    </section>
  );
}
