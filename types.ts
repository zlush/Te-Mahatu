import React from 'react';

export type DonationFrequency = 'monthly' | 'once';

export interface DonationAmount {
  value: number;
  label?: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface ImpactCardData {
  title: string;
  description: string;
  icon: React.ElementType;
}