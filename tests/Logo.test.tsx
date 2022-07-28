import React from 'react';
import Logo from '../src/componentes/Logo';
import { render } from '@testing-library/react';
import '@testing-library/jest-dom';

describe('testeo de componente Logo', () => {
  test('debería renderizar el componente logo en el documento', () => {
    const { getByRole } = render(<Logo anchor="none" />);
    expect(getByRole('img')).toBeInTheDocument();
  });

  test('debería renderizar el logo sin texto', () => {
    const { getByRole } = render(<Logo anchor="none" />);
    expect(getByRole('img')).toHaveAttribute('alt', 'logo-aa-none');
  });

  test('debería renderizar el logo con el texto a la derecha', () => {
    const { getByRole } = render(<Logo anchor="right" />);
    expect(getByRole('img')).toHaveAttribute('alt', 'logo-aa-right');
  });

  test('debería renderizar el logo con el texto por debajo', () => {
    const { getByRole } = render(<Logo anchor="bottom" />);
    expect(getByRole('img')).toHaveAttribute('alt', 'logo-aa-bottom');
  });
});
