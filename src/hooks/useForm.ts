import { useState } from 'react';

interface FormState<T> {
  values: T;
  errors: Partial<Record<keyof T, string>>;
}

export const useForm = <T>(initialState: T) => {
  const [formState, setFormState] = useState<FormState<T>>({ values: initialState, errors: {} });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, values: { ...prev.values, [name]: value } }));
  };

  const resetForm = () => setFormState({ values: initialState, errors: {} });

  return { ...formState, handleChange, resetForm };
};