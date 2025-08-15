import React from 'react';
import 'tailwindcss/tailwind.css';

interface GalleryProps {
  images: string[];
  onImageClick?: (index: number) => void;
}

const Gallery: React.FC<GalleryProps> = ({ images, onImageClick }) => {
  return (
    <div className="grid grid-cols-3 gap-4">
      {images.map((image, index) => (
        <img
          key={index}
          src={image}
          alt={`Gallery Image ${index}`}
          className="w-full h-auto cursor-pointer"
          onClick={() => onImageClick && onImageClick(index)}
          aria-label={`Gallery Image ${index}`}
        />
      ))}
    </div>
  );
};

export default Gallery;
