import React from 'react';
import { Star } from 'lucide-react';

interface RatingStarsProps {
  rating: number;
  reviewCount?: number;
  size?: 'sm' | 'md' | 'lg';
  showNumber?: boolean;
}

export const RatingStars: React.FC<RatingStarsProps> = ({
  rating,
  reviewCount,
  size = 'sm',
  showNumber = false,
}) => {
  const iconSize = size === 'sm' ? 14 : size === 'md' ? 16 : 20;
  const fullStars = Math.floor(rating);
  const hasHalf = rating - fullStars >= 0.3;

  return (
    <div className="inline-flex items-center gap-1.5">
      {showNumber && (
        <span className="text-sm font-medium text-[#0f1111]">{rating.toFixed(1)}</span>
      )}
      <div className="flex items-center" aria-label={`${rating} out of 5 stars`}>
        {[0, 1, 2, 3, 4].map((idx) => {
          const isFilled = idx < fullStars;
          const isHalf = idx === fullStars && hasHalf;
          return (
            <span key={idx} className="relative inline-block">
              <Star
                size={iconSize}
                className="text-gray-300"
                fill="#e5e7eb"
                strokeWidth={1.5}
              />
              {(isFilled || isHalf) && (
                <span
                  className="absolute inset-0 overflow-hidden"
                  style={{ width: isFilled ? '100%' : '50%' }}
                >
                  <Star
                    size={iconSize}
                    className="text-[#de7921]"
                    fill="#ffa41c"
                    strokeWidth={1.5}
                  />
                </span>
              )}
            </span>
          );
        })}
      </div>
      {typeof reviewCount === 'number' && (
        <span className="text-xs text-[#007185] hover:text-[#c7511f] cursor-pointer">
          {reviewCount.toLocaleString()}
        </span>
      )}
    </div>
  );
};
