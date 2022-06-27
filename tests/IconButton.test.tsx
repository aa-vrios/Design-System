import React from 'react';
import IconLabelButtons from '../src/componentes/iconButton/index';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';

describe('InputButtonTest', () => {
  test('Se muestra el boton contenido', () => {
    render(<IconLabelButtons variant="contained"></IconLabelButtons>);
    const button = screen.getByRole('button');
    expect(button.className.includes('contained')).toBe(true);
  });
  test('Se muestra el boton outlined', () => {
    render(<IconLabelButtons variant="outlined"></IconLabelButtons>);
    const button = screen.getByRole('button');
    expect(button.className.includes('outlined')).toBe(true);
  });
  test('Se muestra el boton contained disabled', () => {
    render(<IconLabelButtons variant="contained" disabled></IconLabelButtons>);
    const button = screen.getByRole('button');
    expect(button.className.includes('contained')).toBe(true);
    expect(button.className.includes('disabled')).toBe(true);
  });
  test('Se muestra el boton outlined disabled', () => {
    render(<IconLabelButtons variant="outlined" disabled></IconLabelButtons>);
    const button = screen.getByRole('button');
    expect(button.className.includes('outlined')).toBe(true);
    expect(button.className.includes('disabled')).toBe(true);
  });
});
