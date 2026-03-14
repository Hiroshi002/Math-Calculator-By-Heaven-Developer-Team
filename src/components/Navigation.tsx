"use client";

import React, { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';
import { Language } from '@/lib/translations';

const levelIcons: Record<string, string> = {
  elementary: '📐',
  middleSchool: '📏',
  highSchool: '🎓',
  university: '🔬',
};

const Navigation = ({
  currentLevel,
  setCurrentLevel,
}: {
  currentLevel: string;
  setCurrentLevel: (l: string) => void;
}) => {
  const { t, language, setLanguage } = useLanguage();

  const levels = [
    { id: 'elementary', label: t.elementary },
    { id: 'middleSchool', label: t.middleSchool },
    { id: 'highSchool', label: t.highSchool },
    { id: 'university', label: t.university },
  ];

  const langs: Language[] = ['TH', 'EN', 'CH', 'JP'];

  return (
    <div className="nav-wrapper">
      <nav className="nav-bar">
        {/* Brand */}
        <div className="nav-brand">
          <div className="nav-logo">🧮</div>
          <span className="nav-title" style={{ maxWidth: 220, overflow: 'hidden', textOverflow: 'ellipsis' }}>
            {t.title}
          </span>
        </div>

        {/* Level Tabs */}
        <div className="nav-levels">
          {levels.map((lv) => (
            <button
              key={lv.id}
              className={`nav-btn${currentLevel === lv.id ? ' active' : ''}`}
              onClick={() => setCurrentLevel(lv.id)}
            >
              <span>{levelIcons[lv.id]}</span>
              <span>{lv.label}</span>
            </button>
          ))}
        </div>

        {/* Language Switcher */}
        <div className="nav-right">
          <div className="lang-switcher">
            {langs.map((l) => (
              <button
                key={l}
                className={`lang-btn${language === l ? ' active' : ''}`}
                onClick={() => setLanguage(l)}
              >
                {l}
              </button>
            ))}
          </div>
        </div>
      </nav>
    </div>
  );
};

export default Navigation;
