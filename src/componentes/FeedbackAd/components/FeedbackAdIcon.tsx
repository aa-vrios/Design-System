import React from 'react';
import { Box } from '@mui/material';

const FeedbackAdIcon = ({
  testid,
  Component,
  score,
  selected,
  handleSelect,
}: {
  testid: string;
  Component: React.ElementType;
  score: number;
  selected: number | null;
  handleSelect: (score: number) => void;
}) => {
  return (
    <Box
      data-testid={testid}
      onClick={() => handleSelect(score)}
      sx={{
        cursor: 'pointer',
        color: selected === score ? '#00ACC1' : '#0000008A',
      }}
    >
      <Component sx={{ fontSize: '1.875rem' }} />
    </Box>
  );
};

export default FeedbackAdIcon;
