import React, { useState } from 'react';
import './Rating.css';

const Rating = ({ 
  value = 0, 
  total = 5,
  readonly = true,
  size = 'md',
  onRate,
  showLabel = true
}) => {
  const [hoverValue, setHoverValue] = useState(0);

  const handleClick = (index) => {
    if (!readonly) {
      const newValue = index + 1;
      onRate?.(newValue);
    }
  };

  const handleHover = (index) => {
    if (!readonly) {
      setHoverValue(index + 1);
    }
  };

  const displayValue = hoverValue || value;

  return (
    <div className={`rating rating-${size}`}>
      <div className="rating-stars">
        {[...Array(total)].map((_, index) => (
          <button
            key={index}
            className={`rating-star ${
              index < displayValue ? 'filled' : ''
            }`}
            onClick={() => handleClick(index)}
            onMouseEnter={() => handleHover(index)}
            onMouseLeave={() => setHoverValue(0)}
            disabled={readonly}
            aria-label={`Rate ${index + 1} out of ${total}`}
          >
            ★
          </button>
        ))}
      </div>
      {showLabel && (
        <span className="rating-label">
          {displayValue > 0 ? `${displayValue.toFixed(1)}/${total}` : 'No rating'}
        </span>
      )}
    </div>
  );
};

export default Rating;
