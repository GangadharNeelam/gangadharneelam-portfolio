"use client";

import { useState } from "react";
import PhotoGalleryClient from "./PhotoGalleryClient";
import {
  EyeIcon,
  HeartEmblem,
  LockEmblem,
  OrnamentDivider,
} from "./Ornaments";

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
        setError(data.error || "Invalid name or passcode.");
        return;
      }

      setProfile(data.profile);
      setUsername("");
      setPasscode("");
    } catch {
      setError("Could not connect. Please try again.");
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

  if (!profile) {
    return (
      <div className="cf-container">
        <div className="cf-login-wrap">
          <div className="cf-lock-badge">
            <LockEmblem size={22} />
          </div>

          <div className="cf-login-head">
            <span className="cf-eyebrow">Private Access</span>
            <h1 className="cf-login-title">Personal Keepsake Vault</h1>
            <p className="cf-login-desc">
              A private corner for our inner circle — sign in with your name and
              passcode to open our shared memories and gratitude.
            </p>
          </div>

          <form className="cf-login-form" onSubmit={handleLogin} noValidate>
            <div className="cf-field">
              <label htmlFor="vault-username" className="cf-field-label">
                Name
              </label>
              <input
                id="vault-username"
                name="username"
                type="text"
                autoComplete="username"
                placeholder="Enter your name"
                className="cf-input"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </div>

            <div className="cf-field">
              <label htmlFor="vault-passcode" className="cf-field-label">
                Passcode
              </label>
              <div className="cf-input-wrap">
                <input
                  id="vault-passcode"
                  name="passcode"
                  type={showPasscode ? "text" : "password"}
                  autoComplete="current-password"
                  placeholder="Enter your passcode"
                  className="cf-input cf-input--passcode"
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
              className="cf-btn cf-btn--primary"
              disabled={submitting}
            >
              {submitting ? "Unlocking..." : "Open Our Memories"}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="cf-container">
      {/* Member Header */}
      <div className="cf-vault-topbar">
        <div>
          <span className="cf-eyebrow">{profile.roleBadge}</span>
          <h1 className="cf-page-title" style={{ marginTop: "4px" }}>
            {profile.greeting}
          </h1>
        </div>
        <button
          type="button"
          className="cf-btn cf-btn--secondary"
          onClick={handleLogout}
          disabled={signingOut}
        >
          {signingOut ? "Signing out..." : "Sign Out"}
        </button>
      </div>

      {/* Top Keepsake Card: Our Bond & Gratitude */}
      <section className="cf-vault-hero" aria-labelledby="bond-heading">
        <div className="cf-vault-featured-img">
          <img
            src={profile.featuredPhoto.src}
            alt={profile.featuredPhoto.alt}
            style={{
              objectPosition:
                profile.featuredPhoto.objectPosition || "center 20%",
            }}
          />
        </div>

        <div className="cf-vault-story">
          <div>
            <span className="cf-eyebrow">
              <HeartEmblem size={14} />
              <span>Between Us</span>
            </span>
            <h2 id="bond-heading" className="cf-vault-bond-title">
              {profile.bondHeading}
            </h2>
            <p className="cf-vault-bond-intro" style={{ marginTop: "8px" }}>
              {profile.bondIntro}
            </p>
          </div>

          <div className="cf-gratitude-card">
            <span
              className="cf-eyebrow"
              style={{ color: "var(--cf-forest)" }}
            >
              A Note of Gratitude
            </span>
            <p className="cf-gratitude-quote">&ldquo;{profile.gratitudeQuote}&rdquo;</p>
          </div>

          <div className="cf-bond-pillars">
            <span
              className="cf-eyebrow"
              style={{ color: "var(--cf-ink-secondary)" }}
            >
              What Defines Our Bond
            </span>
            {profile.bondPillars.map((pillar) => (
              <div key={pillar.num} className="cf-bond-pillar">
                <span className="cf-bond-num">{pillar.num}</span>
                <div className="cf-bond-pillar-copy">
                  <span className="cf-bond-pillar-title">{pillar.title}</span>
                  <span className="cf-bond-pillar-text">{pillar.text}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <OrnamentDivider variant="hairline" />

      {/* Shared Photo Collection — Always titled "Our Memories" */}
      <section aria-labelledby="our-memories-heading">
        <div className="cf-vault-memories-head">
          <h2 id="our-memories-heading" className="cf-vault-section-title">
            Our Memories
          </h2>
          <p className="cf-vault-section-sub">
            Tap any photograph to view it full-screen and read its story.
          </p>
        </div>

        <PhotoGalleryClient
          photos={profile.photos}
          galleryLabel="Our Memories photo gallery"
        />
      </section>
    </div>
  );
}
