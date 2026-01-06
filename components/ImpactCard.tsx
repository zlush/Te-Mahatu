import React from 'react';
import { ImpactCardData } from '../types';

interface ImpactCardProps extends ImpactCardData {}

export const ImpactCard: React.FC<ImpactCardProps> = ({ title, description, icon: Icon }) => {
  return (
    <div className="bg-ocean-deep border border-text-border p-6 rounded-2xl hover:border-brand-teal/30 transition-colors duration-300 group">
      <div className="w-12 h-12 bg-ocean-night rounded-xl flex items-center justify-center mb-4 text-brand-teal group-hover:scale-110 transition-transform">
        <Icon className="w-6 h-6" />
      </div>
      <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
      <p className="text-text-soft text-sm leading-relaxed">{description}</p>
    </div>
  );
};