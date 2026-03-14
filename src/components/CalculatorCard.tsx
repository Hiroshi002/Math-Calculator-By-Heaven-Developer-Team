"use client";

import React, { ReactNode } from 'react';

interface CardProps {
  title: string;
  icon?: string; // emoji string
  children: React.ReactNode;
}

export const CalculatorCard: React.FC<CardProps> = ({ title, icon, children }) => {
  return (
    <div className="calc-card">
      <div className="card-header">
        {icon && <div className="card-icon">{icon}</div>}
        <h3 className="card-title">{title}</h3>
      </div>
      <div className="card-body">
        {children}
      </div>
    </div>
  );
};
