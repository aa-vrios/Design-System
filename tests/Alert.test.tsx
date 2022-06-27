import React from 'react';
import Alert from '../src/componentes/Alert';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';

describe('Componente Alert', () => {
  test('Alerta con severity Error', () => {
    render(<Alert severity="error">Alerta</Alert>);
    const alert = screen.getByRole('alert');
    expect(alert.className.includes('Error')).toBe(true);
  });
  test('Alerta con severity Success', () => {
    render(<Alert severity="success">Alerta</Alert>);
    const alert = screen.getByRole('alert');
    expect(alert.className.includes('Success')).toBe(true);
  });
  test('Alerta con variante Outlined', () => {
    render(<Alert variant="outlined">Alerta</Alert>);
    const alert = screen.getByRole('alert');
    expect(alert.className.includes('outlined')).toBe(true);
  });
  test('Alerta con variante Filled', () => {
    render(<Alert variant="filled">Alerta</Alert>);
    const alert = screen.getByRole('alert');
    expect(alert.className.includes('filled')).toBe(true);
  });
});
