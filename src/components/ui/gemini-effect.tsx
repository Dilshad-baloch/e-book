// src/app/ui/google-gemini-effect.tsx
"use client";
import React from "react";

export function GoogleGeminiEffect({ pathLengths }: { pathLengths: any[] }) {
  return (
    <div className="absolute inset-0 flex items-center justify-center">
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 800 800"
        className="absolute"
      >
        <path
          d="M100,400 Q200,200 400,400 T700,400"
          fill="none"
          stroke="rgba(255,255,255,0.3)"
          strokeWidth="4"
          strokeDasharray="1000"
          strokeDashoffset={1000 - (pathLengths[0]?.get() || 0) * 1000}
        />
        <path
          d="M150,400 Q250,250 400,400 T650,400"
          fill="none"
          stroke="rgba(255,255,255,0.3)"
          strokeWidth="4"
          strokeDasharray="1000"
          strokeDashoffset={1000 - (pathLengths[1]?.get() || 0) * 1000}
        />
        <path
          d="M200,400 Q300,300 400,400 T600,400"
          fill="none"
          stroke="rgba(255,255,255,0.3)"
          strokeWidth="4"
          strokeDasharray="1000"
          strokeDashoffset={1000 - (pathLengths[2]?.get() || 0) * 1000}
        />
        <path
          d="M250,400 Q325,350 400,400 T550,400"
          fill="none"
          stroke="rgba(255,255,255,0.3)"
          strokeWidth="4"
          strokeDasharray="1000"
          strokeDashoffset={1000 - (pathLengths[3]?.get() || 0) * 1000}
        />
        <path
          d="M300,400 Q350,375 400,400 T500,400"
          fill="none"
          stroke="rgba(255,255,255,0.3)"
          strokeWidth="4"
          strokeDasharray="1000"
          strokeDashoffset={1000 - (pathLengths[4]?.get() || 0) * 1000}
        />
      </svg>
    </div>
  );
}