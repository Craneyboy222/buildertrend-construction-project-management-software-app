import React from 'react';
import { TextField } from '@mui/material';
import { TimePicker as MuiTimePicker } from '@mui/x-date-pickers/TimePicker';

interface TimePickerProps {
  label: string;
  value: Date | null;
  onChange: (date: Date | null) => void;
  className?: string;
}

const TimePicker: React.FC<TimePickerProps> = ({ label, value, onChange, className }) => {
  return (
    <MuiTimePicker
      label={label}
      value={value}
      onChange={onChange}
      renderInput={(params) => <TextField {...params} className={className} aria-label="Time picker" />}
    />
  );
};

export default TimePicker;
