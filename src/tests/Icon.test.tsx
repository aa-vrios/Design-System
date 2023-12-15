import React from 'react';
import { Icon } from '../componentes';
import { render } from '@testing-library/react';
import '@testing-library/jest-dom';

describe('testeo de componente Icon', () => {
  test('debería renderizar el Icon con el tamaño default', () => {
    const { container } = render(<Icon name="Crown" size="default" />);
    const item = container.querySelector("[height='24']") as HTMLImageElement;
    expect(item).toBeInTheDocument();
  });
  test('debería renderizar el Icon large', () => {
    const { container } = render(<Icon name="Crown" size="large" />);
    const item = container.querySelector("[height='35']") as HTMLImageElement;
    expect(item).toBeInTheDocument();
  });
  test('debería renderizar el componente con color primary', () => {
    const { container } = render(<Icon name="Crown" color="primary" />);
    const item = container.querySelector(
      "[fill='#00ACC1']",
    ) as HTMLImageElement;
    expect(item).toBeInTheDocument();
  });
});
