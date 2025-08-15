import { useState, useEffect } from 'react';

interface GeolocationPosition {
  latitude: number;
  longitude: number;
  error?: string;
}

export const useGeolocation = () => {
  const [position, setPosition] = useState<GeolocationPosition>({ latitude: 0, longitude: 0 });

  useEffect(() => {
    if (!navigator.geolocation) {
      setPosition((prev) => ({ ...prev, error: 'Geolocation is not supported' }));
      return;
    }

    const handleSuccess = (pos: GeolocationPosition) => {
      setPosition({ latitude: pos.coords.latitude, longitude: pos.coords.longitude });
    };

    const handleError = () => {
      setPosition((prev) => ({ ...prev, error: 'Unable to retrieve location' }));
    };

    const watcher = navigator.geolocation.watchPosition(handleSuccess, handleError);

    return () => navigator.geolocation.clearWatch(watcher);
  }, []);

  return position;
};