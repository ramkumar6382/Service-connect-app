import React from "react";
import { C } from "../constants/colors";

export default function Logo({ size = 40, style = {} }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ display: "inline-block", verticalAlign: "middle", flexShrink: 0, ...style }}
    >
      {/* Outer Gear Teeth (8 teeth = 4 rectangles rotated by 45 degrees) */}
      <g fill={C.primary}>
        <rect x="43" y="10" width="14" height="80" rx="3.5" />
        <rect x="43" y="10" width="14" height="80" rx="3.5" transform="rotate(45 50 50)" />
        <rect x="43" y="10" width="14" height="80" rx="3.5" transform="rotate(90 50 50)" />
        <rect x="43" y="10" width="14" height="80" rx="3.5" transform="rotate(135 50 50)" />
      </g>

      {/* Main Gear Outer Circle */}
      <circle cx="50" cy="50" r="32" fill={C.primary} />

      {/* Gear Inner White Ring (adds the clean borders around the gear center) */}
      <circle cx="50" cy="50" r="25" fill="#FFFFFF" stroke={C.primary} strokeWidth="3" />

      {/* ─── TOOLS CROSSING ─── */}

      {/* 1. Wrench: Crossing from top-right to bottom-left */}
      {/* Wrench Shaft */}
      <line x1="33" y1="67" x2="67" y2="33" stroke="#374151" strokeWidth="7" strokeLinecap="round" />
      <line x1="33" y1="67" x2="67" y2="33" stroke="#4B5563" strokeWidth="3" strokeLinecap="round" />

      {/* Top Right Wrench Head */}
      <g transform="translate(67, 33)">
        <circle cx="0" cy="0" r="10" fill="#374151" />
        {/* Wrench Jaw Cutout */}
        <path d="M-6 -6 L6 6 L12 0 L0 -12 Z" fill="#FFFFFF" />
        <circle cx="0" cy="0" r="3.5" fill="#FFFFFF" />
      </g>

      {/* Bottom Left Wrench Head */}
      <g transform="translate(33, 67)">
        <circle cx="0" cy="0" r="10" fill="#374151" />
        {/* Wrench Jaw Cutout */}
        <path d="M-6 -6 L6 6 L-12 0 L0 12 Z" fill="#FFFFFF" />
        <circle cx="0" cy="0" r="3.5" fill="#FFFFFF" />
      </g>

      {/* 2. Screwdriver: Crossing from top-left to bottom-right */}
      {/* Screwdriver Shaft */}
      <line x1="32" y1="32" x2="65" y2="65" stroke="#9CA3AF" strokeWidth="3.5" strokeLinecap="round" />
      
      {/* Screwdriver Handle (Top Left) */}
      <g transform="translate(32, 32) rotate(-45)">
        {/* Handle Main Body */}
        <path d="M-5 -22 C-5 -25, 5 -25, 5 -22 L4 -6 C4 -4, -4 -4, -4 -6 Z" fill="#374151" />
        {/* Handle Ridges */}
        <rect x="-1" y="-21" width="2" height="13" fill="#9CA3AF" rx="0.5" opacity="0.4" />
        {/* Handle Collar */}
        <rect x="-5" y="-5" width="10" height="3" fill="#4B5563" rx="0.5" />
      </g>

      {/* Screwdriver Blade Tip (Bottom Right) */}
      <g transform="translate(65, 65) rotate(-45)">
        <path d="M-2.5 0 L2.5 0 L1.5 7 L-1.5 7 Z" fill="#374151" />
      </g>
    </svg>
  );
}
