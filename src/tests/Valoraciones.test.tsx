import React from 'react';
import { Valoraciones } from '../componentes';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';

describe('Valoraciones Test', () => {
  test('Valoracion Promedio', () => {
    const { container } = render(
      <Valoraciones children={12} anchor="valoracionPromedio" average={4.9} />,
    );
    const component = container.querySelector('.MuiSvgIcon-root');
    expect(component).toBeInTheDocument();
  });
  test('Valoracion Link', () => {
    render(
      <Valoraciones
        anchor="valoracionLink"
        average={4.9}
        children={12}
        href="./"
      />,
    );
    const link = screen.getByRole('link');
    expect(link).toBeInTheDocument();
  });
});
