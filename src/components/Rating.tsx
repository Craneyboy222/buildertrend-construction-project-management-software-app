import React, { useState } from 'react';
import 'tailwindcss/tailwind.css';

interface RatingProps {
  maxRating: number;
  currentRating: number;
  onRatingChange: (rating: number) => void;
}

const Rating: React.FC<RatingProps> = ({ maxRating, currentRating, onRatingChange }) => {
  const [hoveredRating, setHoveredRating] = useState(0);

  const handleMouseEnter = (rating: number) => {
    setHoveredRating(rating);
  };

  const handleMouseLeave = () => {
    setHoveredRating(0);
  };

  const handleClick = (rating: number) => {
    onRatingChange(rating);
  };

  return (
    <div className="flex">
      {Array.from({ length: maxRating }, (_, index) => index + 1).map((rating) => (
        <svg
          key={rating}
          onMouseEnter={() => handleMouseEnter(rating)}
          onMouseLeave={handleMouseLeave}
          onClick={() => handleClick(rating)}
          className={`w-6 h-6 cursor-pointer ${
            rating <= (hoveredRating || currentRating) ? 'text-yellow-500' : 'text-gray-300'
          }`}
          fill="currentColor"
          viewBox="0 0 24 24"
          aria-label={`Rating Star ${rating}`}
        >
          <path d="M12 .587l3.668 7.431 8.2 1.151-6 5.929 1.416 8.268L12 18.896l-7.284 3.87L6.132 15.1l-6-5.929 8.2-1.151z" />
        </svg>
      ))}
    </div>
  );
};

export default Rating;
