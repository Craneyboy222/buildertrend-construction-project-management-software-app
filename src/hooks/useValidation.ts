import { useState, useCallback } from 'react';

export const useValidation = () => {
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = useCallback((values: Record<string, any>, validations: Record<string, (value: any) => string | null>) => {
    const newErrors: Record<string, string> = {};
    for (const key in validations) {
      const error = validations[key](values[key]);
      if (error) {
        newErrors[key] = error;
      }
    }
    setErrors(newErrors);
    return newErrors;
  }, []);

  return { errors, validate };
};