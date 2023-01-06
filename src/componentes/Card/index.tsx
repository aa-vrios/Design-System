import React from 'react';
import { styled } from '@mui/material';
import { Paper } from '@mui/material';

interface ICard {
  children?: JSX.Element;
}

const StyledCard = styled(Paper)`
  align-items: center;
  padding: 24px;
  gap: 12px;
`;

export default function Card({ children }: ICard) {
  return <StyledCard elevation={4}>{children}</StyledCard>;
}
