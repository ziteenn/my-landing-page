import React, { memo } from "react";

// Grainient rendering is temporarily disabled; Grainient.jsx and Grainient.css are preserved in the repository.
export const BackgroundMedia = memo(function BackgroundMedia() {
  return (
    <div
      className="fixed inset-0 w-full h-full z-0 bg-[#0C0A08] overflow-hidden pointer-events-none select-none"
      aria-hidden="true"
    />
  );
});
