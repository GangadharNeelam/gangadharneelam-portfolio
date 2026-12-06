"use client";

import { useState } from "react";
import MemoryReelClient from "./MemoryReelClient";
import PhotoGalleryClient from "./PhotoGalleryClient";
import { EyeIcon } from "./Ornaments";

export default function VaultClient({ initialProfile = null }) {
  const [profile, setProfile] = useState(initialProfile);
  const [username, setUsername] = useState("");
  const [passcode, setPasscode] = useState("");
  const [showPasscode, setShowPasscode] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [signingOut, setSigningOut] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      const res = await fetch("/api/chosen-family/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, passcode }),
      });
      const data = await res.json();

      if (!res.ok || !data.authenticated) {
        setError(data.error || "That name and word didn't match.");
        return;
      }

      setProfile(data.profile);
      setUsername("");
      setPasscode("");
    } catch {
      setError("Could not connect right now. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleLogout = async () => {
    setSigningOut(true);
    try {
      await fetch("/api/chosen-family/auth/logout", { method: "POST" });
      setProfile(null);
      setError("");
    } finally {
      setSigningOut(false);
    }
  };

  /* ===================================================================== */
  /* BESPOKE STATIONERY ENTRANCE (BEFORE LOGIN)                            */
  /* ===================================================================== */
  if (!profile) {
    return (
      <div className="cf-container cf-gate-stage">
        <div className="cf-gate-sheet">
          <div className="cf-wax-seal" aria-hidden="true">
            <svg width="44" height="44" viewBox="0 0 48 48" fill="none">
              <circle
                cx="24"
                cy="24"
                r="21"
                fill="#A64F35"
                fillOpacity="0.11"
                stroke="#A64F35"
                strokeWidth="1.2"
              />
              <circle
                cx="24"
                cy="24"
                r="16.5"
                stroke="#A64F35"
                strokeOpacity="0.45"
                strokeWidth="0.9"
                strokeDasharray="2 2.5"
              />
              <path
                d="M24 14.5C25.9 18.2 28.4 20.6 32 22.5C28.4 24.4 25.9 26.8 24 30.5C22.1 26.8 19.6 24.4 16 22.5C19.6 20.6 22.1 18.2 24 14.5Z"
                stroke="#A64F35"
                strokeWidth="1.3"
                fill="#FCFAF5"
              />
              <circle cx="24" cy="22.5" r="2.1" fill="#A64F35" />
            </svg>
          </div>

          <div className="cf-gate-head">
            <h1 className="cf-gate-title">A quiet page, just for us</h1>
            <p className="cf-gate-sub">
              Write your name and our word to open your letter and memories.
            </p>
          </div>

          <form className="cf-gate-form" onSubmit={handleLogin} noValidate>
            <div className="cf-line-field">
              <label htmlFor="vault-username" className="cf-line-label">
                Your name
              </label>
              <input
                id="vault-username"
                name="username"
                type="text"
                autoComplete="username"
                placeholder="Varma or Gayathri"
                className="cf-line-input"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </div>

            <div className="cf-line-field">
              <label htmlFor="vault-passcode" className="cf-line-label">
                Passcode
              </label>
              <div className="cf-input-wrap">
                <input
                  id="vault-passcode"
                  name="passcode"
                  type={showPasscode ? "text" : "password"}
                  autoComplete="current-password"
                  placeholder="Enter your passcode"
                  className="cf-line-input cf-line-input--pass"
                  value={passcode}
                  onChange={(e) => setPasscode(e.target.value)}
                  required
                />
                <button
                  type="button"
                  className="cf-pass-toggle"
                  onClick={() => setShowPasscode((v) => !v)}
                  aria-label={showPasscode ? "Hide passcode" : "Show passcode"}
                >
                  <EyeIcon off={showPasscode} />
                </button>
              </div>
            </div>

            {error && (
              <div className="cf-form-error" role="alert">
                {error}
              </div>
            )}

            <button
              type="submit"
              className="cf-gate-submit"
              disabled={submitting}
            >
              {submitting ? "Opening..." : "Open letter"}
            </button>
          </form>
        </div>
      </div>
    );
  }

  /* ===================================================================== */
  /* BESPOKE OPEN EDITORIAL LETTER + MOVING MEMORY REEL (AFTER LOGIN)      */
  /* ===================================================================== */
  return (
    <div className="cf-vault-experience">
      <div className="cf-container">
        {/* Minimal Quiet Sign-Out Bar (No Dedication Heading) */}
        <div className="cf-letter-topbar cf-letter-topbar--minimal">
          <button
            type="button"
            className="cf-quiet-signout"
            onClick={handleLogout}
            disabled={signingOut}
          >
            {signingOut ? "Closing..." : "Sign out"}
          </button>
        </div>

        {/* Asymmetric Matted Portrait + Open Personal Letter Spread */}
        <article className="cf-letter-spread" aria-label={`Letter for ${profile.displayName}`}>
          <figure className="cf-matted-portrait">
            <div className="cf-matted-inner">
              <div className="cf-matted-photo">
                <img
                  src={profile.featuredPhoto.src}
                  alt={profile.featuredPhoto.alt}
                  style={{
                    objectPosition:
                      profile.featuredPhoto.objectPosition || "center 20%",
                  }}
                />
              </div>
              {profile.featuredPhoto.marginNote && (
                <figcaption className="cf-matted-note">
                  {profile.featuredPhoto.marginNote}
                </figcaption>
              )}
            </div>
          </figure>

          <div className="cf-letter-body">
            <p className="cf-letter-salutation">{profile.salutation}</p>

            <div className="cf-letter-prose">
              {profile.letterParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="cf-letter-closing">
              <span className="cf-letter-rule" aria-hidden="true" />
              <p className="cf-letter-signoff-line">{profile.signOffLine}</p>
              <p className="cf-letter-signature">{profile.signature}</p>
            </div>
          </div>
        </article>

        {/* Dedicated "Our Memories Together" Gallery */}
        {profile.togetherPhotos && profile.togetherPhotos.length > 0 && (
          <section
            className="cf-together-section"
            aria-labelledby="cf-together-heading"
          >
            <div className="cf-together-head">
              <h2 id="cf-together-heading" className="cf-reel-title">
                {profile.togetherTitle || "Our Memories Together"}
              </h2>
              <p className="cf-reel-note">
                {profile.togetherNote || "Tap any photograph to view it up close."}
              </p>
            </div>

            <PhotoGalleryClient
              key={`together-${profile.id}`}
              photos={profile.togetherPhotos}
              galleryLabel="Our Memories Together photo gallery"
              columns={2}
            />
          </section>
        )}
      </div>

      {/* Whisper-Slow Moving Memory Reel (Analog Filmstrip / Train) */}
      <MemoryReelClient
        key={profile.id}
        photos={profile.photos}
        title={profile.reelTitle}
        note={profile.reelNote}
      />
    </div>
  );
}
