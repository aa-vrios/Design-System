import React from 'react';
import { IconButton } from '../componentes';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';

describe('InputButtonTest', () => {
  test('Se muestra el boton contenido', () => {
    render(<IconButton variant="contained"></IconButton>);
    const button = screen.getByRole('button');
    expect(button.className.includes('contained')).toBe(true);
  });
  test('Se muestra el boton outlined', () => {
    render(<IconButton variant="outlined"></IconButton>);
    const button = screen.getByRole('button');
    expect(button.className.includes('outlined')).toBe(true);
  });
  test('Se muestra el boton contained disabled', () => {
    render(<IconButton variant="contained" disabled></IconButton>);
    const button = screen.getByRole('button');
    expect(button.className.includes('contained')).toBe(true);
    expect(button.className.includes('disabled')).toBe(true);
  });
  test('Se muestra el boton outlined disabled', () => {
    render(<IconButton variant="outlined" disabled></IconButton>);
    const button = screen.getByRole('button');
    expect(button.className.includes('outlined')).toBe(true);
    expect(button.className.includes('disabled')).toBe(true);
  });
});
