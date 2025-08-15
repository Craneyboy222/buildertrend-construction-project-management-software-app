import React from 'react';
import { Card, CardContent, Typography } from '@mui/material';

interface MetricProps {
  label: string;
  value: string | number;
}

const Metric: React.FC<MetricProps> = ({ label, value }) => {
  return (
    <Card variant="outlined">
      <CardContent>
        <Typography variant="subtitle1" component="div">
          {label}
        </Typography>
        <Typography variant="h6" component="div">
          {value}
        </Typography>
      </CardContent>
    </Card>
  );
};

export default Metric;
