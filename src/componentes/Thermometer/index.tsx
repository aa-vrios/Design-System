import React from 'react';
import './style.tsx';
import { defaultStyles } from './style';
import { styled } from '@mui/material';

interface IThermometerProps {
  number?: number;
}

const StyledGrid = styled(`div`)(defaultStyles);

export default function Thermometer({ number }: IThermometerProps) {
  return (
    <StyledGrid className="rectangle-container">
      <div
        id="rectangle-1"
        className={
          number === 0
            ? 'rectangle-disabled'
            : number === 1
            ? 'rectangle-highlighted'
            : 'rectangle-disabled'
        }
      ></div>
      <div
        id="rectangle-2"
        className={
          number === 0
            ? 'rectangle-disabled'
            : number === 2
            ? 'rectangle-highlighted'
            : 'rectangle-disabled'
        }
      ></div>
      <div
        id="rectangle-3"
        className={
          number === 0
            ? 'rectangle-disabled'
            : number === 3
            ? 'rectangle-highlighted'
            : 'rectangle-disabled'
        }
      ></div>
      <div
        id="rectangle-4"
        className={
          number === 0
            ? 'rectangle-disabled'
            : number === 4
            ? 'rectangle-highlighted'
            : 'rectangle-disabled'
        }
      ></div>
      <div
        id="rectangle-5"
        className={
          number === 0
            ? 'rectangle-disabled'
            : number === 5
            ? 'rectangle-highlighted'
            : 'rectangle-disabled'
        }
      ></div>
    </StyledGrid>
  );
}
