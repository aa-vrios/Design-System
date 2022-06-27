import React from 'react';
import InputCodigoVerificacion from '../src/componentes/InputCodigoVerificacion';
import { prettyDOM, render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';

describe('Input de Codigo de Verificacion', () => {
  test('El componente se renderiza sin values', () => {
    render(<InputCodigoVerificacion />);
    const input = screen.getByRole('textbox');
    expect(input).toBeInTheDocument();
  });
  test('Se renderiza con todos los values', () => {
    render(<InputCodigoVerificacion value="888888" length={6} />);
    const input = screen.getAllByText('8');
    expect(input).toHaveLength(6);
  });
  test('Se renderiza con Error', () => {
    render(<InputCodigoVerificacion value="888888" length={6} error={true} />);
    const container = screen?.getByRole('textbox')?.parentElement; //Busco 2 divs arriba del <input/>
    if (!container?.lastElementChild) {
      throw new Error("There's no element.");
    }
    expect(window.getComputedStyle(container?.lastElementChild).border).toBe(
      '1px solid red',
    );
    expect(window.getComputedStyle(container?.lastElementChild).boxShadow).toBe(
      'none',
    );
    expect(window.getComputedStyle(container?.lastElementChild).boxShadow).toBe(
      'none',
    );
  });
  test('Se renderiza disabled', () => {
    render(<InputCodigoVerificacion disabled />);
    const container = screen?.getByRole('textbox')?.parentElement;
    if (!container?.lastElementChild) {
      throw new Error("There's no element.");
    }
    expect(window.getComputedStyle(container?.lastElementChild).color).toBe(
      'rgb(229, 229, 229)',
    );
    expect(
      window.getComputedStyle(container?.lastElementChild).pointerEvents,
    ).toBe('none');
  });
});
