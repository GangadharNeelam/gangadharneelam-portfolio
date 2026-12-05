"use client";

export function CompassEmblem({ size = 24 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 26 26"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="13" cy="13" r="11.5" stroke="#B08A4B" strokeWidth="1.15" />
      <circle
        cx="13"
        cy="13"
        r="8.2"
        stroke="#B08A4B"
        strokeWidth="0.6"
        strokeDasharray="2 2"
      />
      <path
        d="M13 3.5L15.1 10.9L22.5 13L15.1 15.1L13 22.5L10.9 15.1L3.5 13L10.9 10.9L13 3.5Z"
        stroke="#A64F35"
        strokeWidth="1"
        fill="#FCFAF5"
      />
      <circle cx="13" cy="13" r="2" fill="#B8422F" />
    </svg>
  );
}

export function OrnamentDivider({ variant = "lotus" }) {
  if (variant === "hairline") {
    return (
      <div className="cf-divider" aria-hidden="true">
        <svg width="220" height="8" viewBox="0 0 220 8" fill="none">
          <line
            x1="0"
            y1="4"
            x2="98"
            y2="4"
            stroke="#B08A4B"
            strokeWidth="1"
            strokeOpacity="0.45"
          />
          <rect
            x="107"
            y="1"
            width="6"
            height="6"
            transform="rotate(45 110 4)"
            stroke="#B08A4B"
            strokeWidth="1"
          />
          <line
            x1="122"
            y1="4"
            x2="220"
            y2="4"
            stroke="#B08A4B"
            strokeWidth="1"
            strokeOpacity="0.45"
          />
        </svg>
      </div>
    );
  }

  return (
    <div className="cf-divider" aria-hidden="true">
      <svg width="200" height="20" viewBox="0 0 200 20" fill="none">
        <line
          x1="0"
          y1="10"
          x2="72"
          y2="10"
          stroke="#B08A4B"
          strokeWidth="1"
          strokeOpacity="0.55"
        />
        <line
          x1="128"
          y1="10"
          x2="200"
          y2="10"
          stroke="#B08A4B"
          strokeWidth="1"
          strokeOpacity="0.55"
        />
        <circle cx="80" cy="10" r="1.6" fill="#B08A4B" />
        <circle cx="120" cy="10" r="1.6" fill="#B08A4B" />
        <path
          d="M100 3C102.2 6.5 104.5 8.2 108 10C104.5 11.8 102.2 13.5 100 17C97.8 13.5 95.5 11.8 92 10C95.5 8.2 97.8 6.5 100 3Z"
          stroke="#A64F35"
          strokeWidth="1.15"
          fill="#FCFAF5"
        />
        <circle cx="100" cy="10" r="2" fill="#B08A4B" />
      </svg>
    </div>
  );
}

export function LockEmblem({ size = 22 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <rect
        x="4"
        y="11"
        width="16"
        height="10"
        rx="2.5"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path
        d="M8 11V7.5C8 5.29 9.79 3.5 12 3.5C14.21 3.5 16 5.29 16 7.5V11"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <circle cx="12" cy="16" r="1.4" fill="currentColor" />
    </svg>
  );
}

export function HeartEmblem({ size = 16 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M10 17.2C10 17.2 3 12.6 3 7.4C3 5.1 4.7 3.4 6.9 3.4C8.2 3.4 9.4 4.1 10 5.1C10.6 4.1 11.8 3.4 13.1 3.4C15.3 3.4 17 5.1 17 7.4C17 12.6 10 17.2 10 17.2Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function CloseIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path
        d="M5 5L15 15M15 5L5 15"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function EyeIcon({ off = false }) {
  if (off) {
    return (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M3 3L21 21M10.58 10.58A2 2 0 0 0 13.42 13.42M9.88 5.09A9.77 9.77 0 0 1 12 4.8C17 4.8 20.73 8.11 22 12C21.39 13.86 20.23 15.52 18.67 16.77M6.53 6.53C4.48 7.89 2.9 9.79 2 12C3.27 15.89 7 19.2 12 19.2C13.66 19.2 15.22 18.83 16.61 18.17"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M2 12C3.27 8.11 7 4.8 12 4.8C17 4.8 20.73 8.11 22 12C20.73 15.89 17 19.2 12 19.2C7 19.2 3.27 15.89 2 12Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}
