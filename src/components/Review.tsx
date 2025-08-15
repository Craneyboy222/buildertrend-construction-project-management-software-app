import React from 'react';
import { Box, Typography, Rating } from '@mui/material';

interface ReviewProps {
  rating: number;
  text: string;
}

const Review: React.FC<ReviewProps> = ({ rating, text }) => {
  return (
    <Box role="article" aria-label="User review">
      <Rating value={rating} readOnly aria-label={`Rating: ${rating} stars`} />
      <Typography variant="body1" aria-label="Review text">{text}</Typography>
    </Box>
  );
};

export default Review;