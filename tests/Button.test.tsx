import React from 'react';
import Buttons from '../src/componentes/Button/index';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';

describe('ButtonTest', () => {
  test('Contained Button', () => {
    render(<Buttons variant="contained"></Buttons>);
    const button = screen.getByRole('button');
    expect(button.className.includes('contained')).toBe(true);
  });
  test('Outlined button', () => {
    render(<Buttons variant="outlined"></Buttons>);
    const button = screen.getByRole('button');
    expect(button.className.includes('outlined')).toBe(true);
  });
  test('Contained Disabled button', () => {
    render(<Buttons variant="contained" disabled></Buttons>);
    const button = screen.getByRole('button');
    expect(button.className.includes('contained')).toBe(true);
    expect(button.className.includes('disabled')).toBe(true);
  });
  test('Outlained Disabled button', () => {
    render(<Buttons variant="outlined" disabled></Buttons>);
    const button = screen.getByRole('button');
    expect(button.className.includes('outlined')).toBe(true);
    expect(button.className.includes('disabled')).toBe(true);
  });
});
