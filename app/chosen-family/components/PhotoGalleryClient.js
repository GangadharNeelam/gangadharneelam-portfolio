"use client";

import { useEffect, useRef, useState } from "react";
import { CloseIcon } from "./Ornaments";

export default function PhotoGalleryClient({
  photos,
  galleryLabel = "Photo gallery",
  columns = 3,
}) {
  const [activeIndex, setActiveIndex] = useState(null);
  const touchStartX = useRef(null);

  useEffect(() => {
    if (activeIndex === null) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setActiveIndex(null);
      } else if (e.key === "ArrowRight") {
        setActiveIndex((i) => (i + 1) % photos.length);
      } else if (e.key === "ArrowLeft") {
        setActiveIndex((i) => (i - 1 + photos.length) % photos.length);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeIndex, photos.length]);

  const activePhoto = activeIndex !== null ? photos[activeIndex] : null;

  return (
    <>
      <div
        className={`cf-gallery-grid ${
          columns === 2 ? "cf-gallery-grid--two" : ""
        }`.trim()}
        aria-label={galleryLabel}
      >
        {photos.map((photo, idx) => {
          const styleClass = photo.frameStyle
            ? `cf-photo-tile--${photo.frameStyle}`
            : "";
          const ratioClass =
            photo.orientation === "landscape"
              ? "cf-photo-img-wrap--landscape"
              : "cf-photo-img-wrap--portrait";

          return (
            <button
              key={photo.id}
              type="button"
              className={`cf-photo-tile ${styleClass}`.trim()}
              style={photo.tilt ? { "--tile-tilt": photo.tilt } : undefined}
              onClick={() => setActiveIndex(idx)}
              aria-label={`View ${photo.category}: ${photo.caption}`}
            >
              <div className={`cf-photo-img-wrap ${ratioClass}`}>
                <img
                  src={photo.src}
                  alt={photo.alt}
                  style={{
                    objectPosition: photo.objectPosition || "center center",
                  }}
                  loading={idx < 2 ? "eager" : "lazy"}
                />
              </div>

              <div className="cf-photo-meta">
                <div className="cf-photo-meta-top">
                  <span className="cf-photo-cat">{photo.category}</span>
                  <span className="cf-photo-tap-hint">
                    {photo.tapHint || "Tap for story"}
                  </span>
                </div>
                <span className="cf-photo-cap">{photo.caption}</span>
                {photo.subnote && (
                  <span className="cf-photo-subnote">{photo.subnote}</span>
                )}
              </div>
            </button>
          );
        })}
      </div>

      {activePhoto && (
        <div
          className="cf-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={`Viewing ${activePhoto.category}`}
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="cf-lightbox"
            onClick={(e) => e.stopPropagation()}
            onTouchStart={(e) => {
              touchStartX.current = e.touches[0].clientX;
            }}
            onTouchEnd={(e) => {
              if (touchStartX.current === null) return;
              const delta = e.changedTouches[0].clientX - touchStartX.current;
              touchStartX.current = null;
              if (Math.abs(delta) > 45) {
                if (delta < 0) {
                  setActiveIndex((i) => (i + 1) % photos.length);
                } else {
                  setActiveIndex(
                    (i) => (i - 1 + photos.length) % photos.length
                  );
                }
              }
            }}
          >
            <div className="cf-lightbox-head">
              <span className="cf-eyebrow">
                {activePhoto.category} · 0{activeIndex + 1} / 0{photos.length}
              </span>
              <button
                type="button"
                className="cf-icon-btn"
                onClick={() => setActiveIndex(null)}
                aria-label="Close lightbox"
              >
                <CloseIcon />
              </button>
            </div>

            <div className="cf-lightbox-img-box">
              <img src={activePhoto.src} alt={activePhoto.alt} />
            </div>

            <div className="cf-lightbox-story">
              <p className="cf-lightbox-caption">{activePhoto.caption}</p>
              {activePhoto.description && (
                <p className="cf-lightbox-desc">{activePhoto.description}</p>
              )}
            </div>

            <div className="cf-lightbox-controls">
              <button
                type="button"
                className="cf-btn cf-btn--ghost"
                onClick={() =>
                  setActiveIndex((i) => (i - 1 + photos.length) % photos.length)
                }
              >
                ← Previous
              </button>
              <button
                type="button"
                className="cf-btn cf-btn--ghost"
                onClick={() =>
                  setActiveIndex((i) => (i + 1) % photos.length)
                }
              >
                Next →
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
