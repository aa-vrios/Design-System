import React from 'react';
import Valoraciones from '../src/componentes/Valoraciones';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';

describe('Valoraciones Test', () => {
  test('Valoracion Promedio', () => {
    render(
      <Valoraciones children={12} anchor="valoracionPromedio" average="4.9" />,
    );
    const valoracion = screen.getByText('4.9');
    expect(valoracion).toBeInTheDocument();
  });
  test('Valoracion Total', () => {
    render(
      <Valoraciones anchor="valoracionTotal" average="4.9" children={12} />,
    );
    const valoracion = screen.getByText('4.9 · (12)');
    expect(valoracion).toBeInTheDocument();
  });
  test('Valoracion Link', () => {
    render(
      <Valoraciones
        anchor="valoracionLink"
        average="4.9"
        children={12}
        href="./"
      />,
    );
    const link = screen.getByRole('link');
    expect(link).toBeInTheDocument();
  });
});
