import React, { useState } from 'react';
import { DonationFrequency } from '../types';
import { Check, Heart, Lock } from 'lucide-react';

interface DonationWidgetProps {
  className?: string;
}

const AMOUNTS = [5000, 10000, 20000, 35000];

export const DonationWidget: React.FC<DonationWidgetProps> = ({ className }) => {
  const [frequency, setFrequency] = useState<DonationFrequency>('monthly');
  const [selectedAmount, setSelectedAmount] = useState<number>(10000);
  const [customAmount, setCustomAmount] = useState<string>('');

  const handleAmountClick = (amount: number) => {
    setSelectedAmount(amount);
    setCustomAmount('');
  };

  const handleCustomAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCustomAmount(e.target.value);
    setSelectedAmount(0);
  };

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('es-CL', { style: 'currency', currency: 'CLP', maximumFractionDigits: 0 }).format(val);
  };

  return (
    <div className={`bg-ocean-deep border border-text-border rounded-2xl p-6 shadow-2xl relative overflow-hidden ${className}`}>
      {/* Decorative accent */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-brand-teal to-brand-seafoam"></div>

      {/* Frequency Toggle */}
      <div className="flex bg-ocean-night p-1 rounded-full mb-6 relative">
        <button
          onClick={() => setFrequency('monthly')}
          className={`flex-1 py-3 text-sm font-bold rounded-full transition-all duration-300 z-10 ${
            frequency === 'monthly' ? 'bg-brand-teal text-ocean-night shadow-lg' : 'text-text-soft hover:text-white'
          }`}
        >
          Mensual
        </button>
        <button
          onClick={() => setFrequency('once')}
          className={`flex-1 py-3 text-sm font-bold rounded-full transition-all duration-300 z-10 ${
            frequency === 'once' ? 'bg-brand-teal text-ocean-night shadow-lg' : 'text-text-soft hover:text-white'
          }`}
        >
          Única vez
        </button>
      </div>

      <div className="mb-6">
        <h3 className="text-text-soft text-sm mb-3 font-medium">Elige tu monto de impacto:</h3>
        <div className="grid grid-cols-2 gap-3 mb-4">
          {AMOUNTS.map((amount) => (
            <button
              key={amount}
              onClick={() => handleAmountClick(amount)}
              className={`py-3 px-2 rounded-xl border text-lg font-bold transition-all ${
                selectedAmount === amount
                  ? 'border-brand-teal bg-brand-teal/10 text-brand-teal'
                  : 'border-text-border bg-ocean-night text-white hover:border-brand-seafoam/50'
              }`}
            >
              {formatCurrency(amount)}
            </button>
          ))}
        </div>
        
        {/* Custom Amount */}
        <div className="relative">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-text-soft">$</span>
          <input
            type="number"
            placeholder="Otro monto"
            value={customAmount}
            onChange={handleCustomAmountChange}
            className="w-full bg-ocean-night border border-text-border rounded-xl py-3 pl-8 pr-4 text-white placeholder-text-border focus:outline-none focus:border-brand-teal transition-colors"
          />
        </div>
      </div>

      {/* CTA */}
      <button className="w-full bg-brand-coral hover:bg-brand-coralDark text-white font-bold py-4 rounded-xl shadow-lg shadow-brand-coral/20 transform active:scale-[0.98] transition-all flex items-center justify-center gap-2 group">
        <span>Continuar al pago seguro</span>
        <Heart className="w-5 h-5 group-hover:fill-current transition-all" />
      </button>

      {/* Trust Microcopy */}
      <div className="mt-4 flex items-center justify-center gap-2 text-xs text-text-soft opacity-80">
        <Lock className="w-3 h-3" />
        <p>Pago 100% seguro. Recibirás confirmación por correo.</p>
      </div>
    </div>
  );
};