"use client";

import React from "react";
import { Lang } from "@/lib/math-data";

interface LanguageDropdownProps {
  lang: Lang;
  setLang: (l: Lang) => void;
  showLangMenu: boolean;
  setShowLangMenu: (show: boolean) => void;
  isHidden: boolean;
}

export function LanguageDropdown({
  lang,
  setLang,
  showLangMenu,
  setShowLangMenu,
  isHidden
}: LanguageDropdownProps) {
  return (
    <div 
      className="lang-dropdown-wrapper" 
      style={{ 
        opacity: isHidden ? 0 : 1, 
        pointerEvents: isHidden ? "none" : "auto",
        transition: "0.3s"
      }}
      onClick={e => e.stopPropagation()}
    >
      <div className="lang-dropdown-trigger" onClick={() => setShowLangMenu(!showLangMenu)}>
        <i className="fa-solid fa-globe"></i>
        <span>{lang}</span>
        <i className={`fa-solid fa-chevron-down`} style={{ fontSize: 10, transition: '0.3s', transform: showLangMenu ? 'rotate(180deg)' : '' }}></i>
      </div>
      
      {showLangMenu && (
        <div className="lang-menu-p">
          {(['en', 'th', 'jp', 'ch'] as Lang[]).map(l => (
            <button
              key={l}
              onClick={() => {
                setLang(l);
                setShowLangMenu(false);
              }}
              className={`lang-item-p ${lang === l ? "active" : ""}`}
            >
              <span>{l.toUpperCase()}</span>
              {lang === l && <i className="fa-solid fa-check" style={{ fontSize: 10 }}></i>}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
