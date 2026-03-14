"use client";

import React from "react";
import { uiTranslations, Lang } from "@/lib/math-data";

interface HeroSectionProps {
  lang: Lang;
  search: string;
  setSearch: (s: string) => void;
}

export function HeroSection({ lang, search, setSearch }: HeroSectionProps) {
  return (
    <div className="hero-section">
      <div className="header-icon-premium">
        <i className="fa-solid fa-calculator"></i>
      </div>
      <h1 className="app-title">
        {uiTranslations.appName[lang]}<span className="dot">.</span>
      </h1>
      <p className="app-desc">
        {uiTranslations.appDesc[lang]}
      </p>
      
      <div className="search-container-premium">
        <input 
          type="text" 
          placeholder={uiTranslations.searchPlace[lang]}
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
        <i className="fa-solid fa-magnifying-glass"></i>
      </div>
    </div>
  );
}
