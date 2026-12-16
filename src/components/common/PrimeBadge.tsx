import React from 'react';
import { Check } from 'lucide-react';

export const PrimeBadge: React.FC<{ className?: string }> = ({ className = '' }) => (
  <span className={`inline-flex items-center font-bold tracking-tight text-xs select-none ${className}`}>
    <Check size={14} strokeWidth={3.5} className="text-[#ff9900] -mr-0.5" />
    <span className="text-[#00a8e1] font-extrabold italic">prime</span>
  </span>
);
