import { Box, styled } from '@mui/material';
import React from 'react';

interface IThermometerProps {
  number: number;
}
interface IRectangle {
  highlated: string;
  disabled: boolean;
}

const RectangleContainer = styled(Box)`
  display: flex;
  align-items: center;
`;

const Rectangle = styled(Box)<IRectangle>`
  width: 59px;
  height: 8px;
  border-radius: 8px;
  margin: 4px;
  background-color: ${({ highlated, disabled }) =>
    `${highlated}${disabled ? '1F' : ''}`};
`;

export default function Thermometer({ number }: IThermometerProps) {
  const thermometerColors = [
    '#D32F2F',
    '#ED6C02',
    '#FDD835',
    '#7CB342',
    '#2E7D32',
  ];

  return (
    <RectangleContainer data-testid="thermometer">
      {thermometerColors?.map((color, index) => (
        <Rectangle
          highlated={color}
          disabled={number !== index + 1}
          key={index}
        />
      ))}
    </RectangleContainer>
  );
}
