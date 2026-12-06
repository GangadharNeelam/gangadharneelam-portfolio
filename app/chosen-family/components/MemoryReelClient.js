"use client";

import { useEffect, useRef, useState } from "react";
import { CloseIcon } from "./Ornaments";

const FRAME_TILTS = ["-1.4deg", "1deg", "-0.8deg", "1.3deg", "-1.1deg", "0.7deg"];

export default function MemoryReelClient({
  photos = [],
  title = "Moments I keep close",
  note = "Hover or tap any frame to pause and read it up close.",
}) {
  const [paused, setPaused] = useState(false);
  const [touchPaused, setTouchPaused] = useState(false);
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

  if (!photos.length) return null;

  const isTrackPaused = paused || touchPaused || activeIndex !== null;
  const durationSec = Math.max(36, photos.length * 8);
  const activePhoto = activeIndex !== null ? photos[activeIndex] : null;

  const renderStrip = (copyKey, isDuplicate = false) => (
    <div
      className="cf-reel-group"
      aria-hidden={isDuplicate ? "true" : undefined}
      key={copyKey}
    >
      {photos.map((photo, idx) => {
        const tilt = FRAME_TILTS[idx % FRAME_TILTS.length];
        return (
          <button
            key={`${copyKey}-${photo.id}`}
            type="button"
            tabIndex={isDuplicate ? -1 : 0}
            className="cf-reel-frame"
            style={{ "--frame-tilt": tilt }}
            onClick={() => setActiveIndex(idx)}
            aria-label={`View memory: ${photo.caption}`}
          >
            <div className="cf-reel-photo-mat">
              <img
                src={photo.src}
                alt={isDuplicate ? "" : photo.alt}
                style={{
                  objectPosition: photo.objectPosition || "center 22%",
                }}
                loading={idx < 3 && !isDuplicate ? "eager" : "lazy"}
              />
            </div>
            <span className="cf-reel-caption">{photo.caption}</span>
          </button>
        );
      })}
    </div>
  );

  return (
    <section className="cf-reel-section" aria-labelledby="cf-reel-heading">
      <div className="cf-container">
        <div className="cf-reel-head">
          <div>
            <h2 id="cf-reel-heading" className="cf-reel-title">
              {title}
            </h2>
            <p className="cf-reel-note">{note}</p>
          </div>

          <button
            type="button"
            className="cf-reel-toggle"
            onClick={() => setPaused((p) => !p)}
            aria-pressed={paused}
          >
            <span className="cf-reel-toggle-dot" aria-hidden="true" />
            <span>{paused ? "Resume reel" : "Pause reel"}</span>
          </button>
        </div>
      </div>

      {/* Full-bleed Whisper-Slow Moving Train / Analog Filmstrip */}
      <div
        className={`cf-reel-viewport ${isTrackPaused ? "is-paused" : ""}`}
        onTouchStart={() => setTouchPaused(true)}
        onTouchEnd={() => setTimeout(() => setTouchPaused(false), 1800)}
      >
        <div
          className="cf-reel-track"
          style={{ "--reel-duration": `${durationSec}s` }}
        >
          {renderStrip("primary", false)}
          {renderStrip("clone", true)}
        </div>
      </div>

      {/* Full-Screen Story Lightbox */}
      {activePhoto && (
        <div
          className="cf-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={`Viewing ${activePhoto.caption}`}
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
                {String(activeIndex + 1).padStart(2, "0")} /{" "}
                {String(photos.length).padStart(2, "0")}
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
    </section>
  );
}
