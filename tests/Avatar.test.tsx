import React from 'react';
import Avatar from '../src/componentes/Avatar';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';

describe('testeo del componente Avatar', () => {
  const props = {
    badge: +true,
    small: {
      true: +true,
      false: +false,
    },
  };

  test('debería renderizar el componente en el documento', () => {
    const { container } = render(
      // @ts-ignore
      <Avatar variant="rounded" badge={+true} small={+false} />,
    );
    const component = container.querySelector('div');
    expect(component).toBeInTheDocument;
  });

  test('el componente debería tener una variante', () => {
    render(<Avatar variant="rounded" badge={+true} small={+false} />);
    const variant = document.querySelectorAll('div')[1];
    expect(variant).toHaveClass('MuiAvatar-rounded');
  });

  test('el componente debería tener una imagen', () => {
    render(<Avatar variant="rounded" badge={+true} small={+false} />);
    const img = document.querySelector('svg');
    expect(img).toHaveClass('MuiSvgIcon-root');
  });

  test('el componente debería ser de un tamaño más pequeño', () => {
    const { getByTestId } = render(
      <Avatar variant="rounded" badge={+true} small={+true} testid="small" />,
    );
    expect(getByTestId('small')).toBeDefined();
  });
});
