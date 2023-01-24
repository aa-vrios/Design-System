import React from 'react';
import { styled } from '@mui/material';
import { Paper, PaperProps } from '@mui/material';

const StyledCard = styled(Paper)`
  align-items: center;
  padding: 24px;
  gap: 12px;
`;

export default function Card(props: PaperProps) {
  const defaultProps: PaperProps = {
    elevation: 4,
    ...props,
  };
  return <StyledCard {...defaultProps} />;
}
