"use client"

import React from "react"

interface LogoProps {
  size?: "sm" | "md" | "lg"
  showText?: boolean
  className?: string
}

export function BrightCastLogoSymbol({ className = "w-9 h-9" }: { className?: string }) {
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      {/* Background Soft Glow */}
      <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-purple-600 via-pink-500 to-amber-500 opacity-40 blur-md group-hover:opacity-75 transition-opacity duration-300" />
      
      {/* Swirl Spiral SVG Emblem */}
      <svg
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="relative w-full h-full drop-shadow-[0_0_10px_rgba(236,72,153,0.5)]"
      >
        <defs>
          <linearGradient id="brightcastSwirlGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#C084FC" />
            <stop offset="25%" stopColor="#A855F7" />
            <stop offset="50%" stopColor="#EC4899" />
            <stop offset="75%" stopColor="#F97316" />
            <stop offset="100%" stopColor="#FBBF24" />
          </linearGradient>
        </defs>

        {/* 20 Curved Spiral Blades forming the Brightcast Swirl Vortex */}
        <g stroke="url(#brightcastSwirlGrad)" strokeWidth="2.4" strokeLinecap="round">
          <path d="M 56.00 50.00 C 68.66 61.66, 64.24 85.23, 51.54 93.97" opacity="0.95" />
          <path d="M 55.71 51.85 C 64.14 66.85, 52.65 87.91, 37.87 92.30" opacity="0.95" />
          <path d="M 54.85 53.53 C 58.24 70.40, 40.81 86.87, 25.40 86.48" opacity="0.95" />
          <path d="M 53.53 54.85 C 51.53 71.95, 29.86 82.23, 15.33 77.09" opacity="0.95" />
          <path d="M 51.85 55.71 C 44.68 71.35, 20.89 74.43, 8.65 65.05" opacity="0.95" />
          <path d="M 50.00 56.00 C 38.34 68.66, 14.77 64.24, 6.03 51.54" opacity="0.95" />
          <path d="M 48.15 55.71 C 33.15 64.14, 12.09 52.65, 7.70 37.87" opacity="0.95" />
          <path d="M 46.47 54.85 C 29.60 58.24, 13.13 40.81, 13.52 25.40" opacity="0.95" />
          <path d="M 45.15 53.53 C 28.05 51.53, 17.77 29.86, 22.91 15.33" opacity="0.95" />
          <path d="M 44.29 51.85 C 28.65 44.68, 25.57 20.89, 34.95 8.65" opacity="0.95" />
          <path d="M 44.00 50.00 C 31.34 38.34, 35.76 14.77, 48.46 6.03" opacity="0.95" />
          <path d="M 44.29 48.15 C 35.86 33.15, 47.35 12.09, 62.13 7.70" opacity="0.95" />
          <path d="M 45.15 46.47 C 41.76 29.60, 59.19 13.13, 74.60 13.52" opacity="0.95" />
          <path d="M 46.47 45.15 C 48.47 28.05, 70.14 17.77, 84.67 22.91" opacity="0.95" />
          <path d="M 48.15 44.29 C 55.32 28.65, 79.11 25.57, 91.35 34.95" opacity="0.95" />
          <path d="M 50.00 44.00 C 61.66 31.34, 85.23 35.76, 93.97 48.46" opacity="0.95" />
          <path d="M 51.85 44.29 C 66.85 35.86, 87.91 47.35, 92.30 62.13" opacity="0.95" />
          <path d="M 53.53 45.15 C 70.40 41.76, 86.87 59.19, 86.48 74.60" opacity="0.95" />
          <path d="M 54.85 46.47 C 71.95 48.47, 82.23 70.14, 77.09 84.67" opacity="0.95" />
          <path d="M 55.71 48.15 C 71.35 55.32, 74.43 79.11, 65.05 91.35" opacity="0.95" />
        </g>
        
        {/* Center Iris Core */}
        <circle cx="50" cy="50" r="5" fill="#FBBF24" opacity="0.8" />
        <circle cx="50" cy="50" r="2.5" fill="#FFFFFF" />
      </svg>
    </div>
  )
}

export function BrightCastLogo({ size = "md", showText = true, className = "" }: LogoProps) {
  const iconSizes = {
    sm: "w-7 h-7",
    md: "w-9 h-9",
    lg: "w-12 h-12",
  }

  const textSizes = {
    sm: "text-lg",
    md: "text-2xl",
    lg: "text-3xl",
  }

  return (
    <div className={`flex items-center gap-2.5 group select-none ${className}`}>
      <div className="relative flex-shrink-0">
        <BrightCastLogoSymbol className={iconSizes[size]} />
      </div>
      
      {showText && (
        <span className={`font-bold tracking-tight ${textSizes[size]} text-white font-sans flex items-center`}>
          <span className="tracking-tight text-white font-semibold">Bright</span>
          <span className="tracking-tight text-white/90 font-normal">cast</span>
        </span>
      )}
    </div>
  )
}

export default BrightCastLogo
