import { useRef, useState } from "react";
import type { GalleryImage } from "../../types/project";
import { publicAssetUrl } from "../../utils/publicAssetUrl";
import { ImagePlaceholder } from "./ImagePlaceholder";

export function ProjectGallery({ images }: { images: GalleryImage[] }) {
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [failed, setFailed] = useState<Record<number, boolean>>({});

  if (!images.length) return null;

  const getActiveIndex = (element: HTMLDivElement) => {
    const slides = Array.from(
      element.querySelectorAll<HTMLElement>(".gallery-slide"),
    );

    const trackLeft = element.getBoundingClientRect().left + element.clientLeft;

    let activeIndex = 0;
    let minDistance = Infinity;

    slides.forEach((slide, index) => {
      const distance = Math.abs(slide.getBoundingClientRect().left - trackLeft);

      if (distance < minDistance) {
        minDistance = distance;
        activeIndex = index;
      }
    });

    return activeIndex;
  };

  const move = (direction: number) => {
    const element = track.current;

    if (!element) return;

    const slides = element.querySelectorAll<HTMLElement>(".gallery-slide");

    const current = getActiveIndex(element);
    const next = (current + direction + slides.length) % slides.length;

    slides[next]?.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
      inline: "start",
    });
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

  const handleScroll = (event: React.UIEvent<HTMLDivElement>) => {
    const next = getActiveIndex(event.currentTarget);

    setActive((current) => (current === next ? current : next));
  };

  return (
    <section className="gallery" aria-label="Галерея проекта">
      <h3 className="gallery-heading">📸 Галерея</h3>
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
