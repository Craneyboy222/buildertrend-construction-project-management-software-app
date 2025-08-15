import React from 'react';
import { Card, CardContent, Typography } from '@mui/material';

interface StatsProps {
  title: string;
  value: string | number;
  description?: string;
}

const Stats: React.FC<StatsProps> = ({ title, value, description }) => {
  return (
    <Card>
      <CardContent>
        <Typography variant="h5" component="div">
          {title}
        </Typography>
        <Typography variant="h4" component="div">
          {value}
        </Typography>
        {description && <Typography color="text.secondary">{description}</Typography>}
      </CardContent>
    </Card>
  );
};

export default Stats;
