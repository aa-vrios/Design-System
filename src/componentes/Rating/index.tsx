import React from 'react';
import Rating from '@mui/material/Rating';
import type { RatingProps } from '@mui/material';

export default function Ratings(props: RatingProps) {
  const propsDefault: RatingProps = {
    ...props,
  };
  return (
    <>
      <Rating {...propsDefault} />
    </>
  );
}
