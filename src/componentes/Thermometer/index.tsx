import { styled } from '@mui/material';
import React from 'react';

interface IThermometerProps {
  number?: number;
}
interface IRectangle {
  highlated: string;
  disabled: boolean;
}

const RectangleContainer = styled('div')`
  display: flex;
  align-items: center;
`;

const Rectangle = styled('div')<IRectangle>`
  width: 59px;
  height: 8px;
  border-radius: 8px;
  margin: 4px;
  background-color: ${({ highlated, disabled }) =>
    `${highlated}${disabled ? '1F' : ''}`};
`;

export default function Thermometer({ number }: IThermometerProps) {
  return (
    <RectangleContainer data-testid="thermometer">
      <Rectangle highlated="#D32F2F" disabled={number !== 1} />
      <Rectangle highlated="#ED6C02" disabled={number !== 2} />
      <Rectangle highlated="#FDD835" disabled={number !== 3} />
      <Rectangle highlated="#7CB342" disabled={number !== 4} />
      <Rectangle highlated="#2E7D32" disabled={number !== 5} />
    </RectangleContainer>
  );
}
