import React from 'react';
import { useStore } from '../../context/StoreContext';

interface PriceDisplayProps {
  price: number;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

export const PriceDisplay: React.FC<PriceDisplayProps> = ({
  price,
  size = 'md',
  className = '',
}) => {
  const { country, convertPrice } = useStore();
  const converted = convertPrice(price);
  const fixed = converted.toFixed(country.decimals);
  const [whole, cents] = fixed.split('.');

  const dollarClasses = {
    sm: 'text-base font-bold',
    md: 'text-xl font-bold',
    lg: 'text-2xl font-medium',
    xl: 'text-3xl font-medium',
  }[size];

  const superClasses = {
    sm: 'text-[10px] top-[-0.35em]',
    md: 'text-xs top-[-0.45em]',
    lg: 'text-xs top-[-0.55em]',
    xl: 'text-sm top-[-0.55em]',
  }[size];

  return (
    <span className={`inline-flex items-baseline text-[#0f1111] leading-none ${className}`}>
      <span className={`relative font-normal mr-0.5 ${superClasses}`}>
        {country.symbol}
      </span>
      <span className={dollarClasses}>{Number(whole).toLocaleString()}</span>
      {country.decimals > 0 && cents && (
        <span className={`relative font-normal ml-0.5 ${superClasses}`}>{cents}</span>
      )}
    </span>
  );
};
