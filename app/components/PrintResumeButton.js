"use client";

export default function PrintResumeButton() {
  return (
    <button
      type="button"
      className="pf-btn-primary"
      onClick={() => window.print()}
    >
      Print / Save PDF
    </button>
  );
}
