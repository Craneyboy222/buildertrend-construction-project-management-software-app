import React, { useState } from 'react';
import 'tailwindcss/tailwind.css';

interface CarouselProps {
  images: string[];
}

const Carousel: React.FC<CarouselProps> = ({ images }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const goToPrevious = () => {
    setCurrentIndex((prevIndex) => (prevIndex === 0 ? images.length - 1 : prevIndex - 1));
  };

  const goToNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex === images.length - 1 ? 0 : prevIndex + 1));
  };

  return (
    <div className="relative">
      <button
        onClick={goToPrevious}
        className="absolute left-0 top-1/2 transform -translate-y-1/2 bg-black text-white p-2"
        aria-label="Previous Slide"
      >
        &lt;
      </button>
      <img src={images[currentIndex]} alt={`Slide ${currentIndex}`} className="w-full h-auto" />
      <button
        onClick={goToNext}
        className="absolute right-0 top-1/2 transform -translate-y-1/2 bg-black text-white p-2"
        aria-label="Next Slide"
      >
        &gt;
      </button>
    </div>
  );
};

export default Carousel;
