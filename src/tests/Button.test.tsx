import React from 'react';
import { Button } from '../componentes';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';

describe('ButtonTest', () => {
  test('Contained Button', () => {
    render(<Button variant="contained"></Button>);
    const button = screen.getByRole('button');
    expect(button.className.includes('contained')).toBe(true);
  });
  test('Outlined button', () => {
    render(<Button variant="outlined"></Button>);
    const button = screen.getByRole('button');
    expect(button.className.includes('outlined')).toBe(true);
  });
  test('Contained Disabled button', () => {
    render(<Button variant="contained" disabled></Button>);
    const button = screen.getByRole('button');
    expect(button.className.includes('contained')).toBe(true);
    expect(button.className.includes('disabled')).toBe(true);
  });
  test('Outlained Disabled button', () => {
    render(<Button variant="outlined" disabled></Button>);
    const button = screen.getByRole('button');
    expect(button.className.includes('outlined')).toBe(true);
    expect(button.className.includes('disabled')).toBe(true);
  });
});
