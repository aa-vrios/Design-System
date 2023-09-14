import { Box, styled } from '@mui/material';
import React from 'react';

interface IThermometerProps {
  number: number;
  variant?: 'dissabled';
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

const DissabledRectangle = styled(Box)`
  width: 59px;
  height: 8px;
  border-radius: 8px;
  margin: 4px;
`;

// type for exagesimal color
const thermometerColors = [
  '#D32F2F',
  '#ED6C02',
  '#FDD835',
  '#7CB342',
  '#2E7D32',
];

const dissabledColors = {
  active: '#00000099',
  dissabled: '#D9D9D9',
};

export default function Thermometer({ number, variant }: IThermometerProps) {
  if (variant === 'dissabled') {
    return (
      <RectangleContainer data-testid="thermometer-dissabled">
        {Array.from({ length: 5 }, (_, i) => i + 1)?.map((_, index) => (
          <DissabledRectangle
            sx={{
              backgroundColor:
                number !== index + 1
                  ? dissabledColors.dissabled
                  : dissabledColors.active,
            }}
            key={index}
          />
        ))}
      </RectangleContainer>
    );
  }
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
