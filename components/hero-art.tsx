"use client";

import Image from "next/image";
import { Moon, Sun } from "lucide-react";
import { toggleTheme } from "./site-header";

export function HeroArt() {
  return (
    <div className="hero-art">
      <div className="landscape">
        <Image src="/himalayas.webp" width={1536} height={1024} alt="" unoptimized preload />
        <button type="button" className="solar-switch" onClick={toggleTheme} title="Change theme">
          <span className="sr-only light-only">Switch landscape to night</span>
          <span className="sr-only dark-only">Switch landscape to day</span>
          <Moon className="light-only" />
          <Sun className="dark-only" />
        </button>
        <svg className="sun-orbit" viewBox="0 0 1536 1024" aria-hidden="true" fill="none">
          <g transform="translate(1022 285)" stroke="currentColor">
            <path className="solar-arc" pathLength="1" d="M-253 45a257 257 0 1 1 506 0" />
            <path className="solar-ticks" strokeDasharray="2 11.9" d="M-270 0a270 270 0 0 1 540 0" />
            <g className="satellite">
              <circle cx="-207" cy="-152" r="8" fill="currentColor" />
              <circle cx="-207" cy="-152" r="15" />
            </g>
          </g>
        </svg>
      </div>
    </div>
  );
}
