import React from 'react';
import { CircularProgress } from '@mui/material';
import classNames from 'classnames';

interface ImageProps {
  src: string;
  alt: string;
  className?: string;
  onError?: () => void;
  onLoad?: () => void;
}

const Image: React.FC<ImageProps> = ({ src, alt, className, onError, onLoad }) => {
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState(false);

  const handleError = () => {
    setError(true);
    setLoading(false);
    if (onError) onError();
  };

  const handleLoad = () => {
    setLoading(false);
    if (onLoad) onLoad();
  };

  return (
    <div className="relative">
      {loading && <CircularProgress className="absolute top-0 left-0" />}
      {error ? (
        <div className="text-red-500">Failed to load image</div>
      ) : (
        <img
          src={src}
          alt={alt}
          className={classNames('w-full h-auto', className)}
          onLoad={handleLoad}
          onError={handleError}
          aria-label={alt}
        />
      )}
    </div>
  );
};

export default Image;
