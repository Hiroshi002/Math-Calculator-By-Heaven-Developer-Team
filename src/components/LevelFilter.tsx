"use client";

import React from "react";
import { levels, uiTranslations, Lang } from "@/lib/math-data";

interface LevelFilterProps {
  lang: Lang;
  activeLevel: "all" | string;
  setActiveLevel: (level: "all" | string) => void;
}

export function LevelFilter({ lang, activeLevel, setActiveLevel }: LevelFilterProps) {
  return (
    <div className="level-grid-premium">
      <div 
        className={`level-card-p ${activeLevel === "all" ? "active" : ""}`}
        style={{ ["--lv-color" as any]: "var(--primary)" }}
        onClick={() => setActiveLevel("all")}
      >
        <div className="level-card-icon" style={{ color: "var(--primary)" }}><i className="fa-solid fa-table-cells-large"></i></div>
        <div className="level-content">
          <div className="level-card-sub">{uiTranslations.explore[lang]}</div>
          <div className="level-card-title">{uiTranslations.allLevels[lang]}</div>
        </div>
      </div>
      
      {levels.map(lv => (
        <div 
          key={lv.id}
          className={`level-card-p ${activeLevel === lv.id ? "active" : ""}`}
          style={{ ["--lv-color" as any]: lv.color }}
          onClick={() => setActiveLevel(lv.id)}
        >
          <div className="level-card-icon" style={{ color: lv.color }}><i className={`fa-solid ${lv.icon}`}></i></div>
          <div className="level-content">
            <div className="level-card-sub">{uiTranslations.eduLevel[lang]}</div>
            <div className="level-card-title" style={{ color: activeLevel === lv.id ? lv.color : '#fff' }}>{lv.title[lang]}</div>
          </div>
        </div>
      ))}
    </div>
  );
}
