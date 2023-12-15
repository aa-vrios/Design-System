import React from 'react';
import { Illustration } from '../componentes';
import { render } from '@testing-library/react';
import '@testing-library/jest-dom';

describe('testeo de componente Illustration', () => {
  test('debería renderizar el componente default', () => {
    const { container } = render(<Illustration name="SeeYouSoon" />);
    const item = container.querySelector("[height='360']") as HTMLImageElement;
    expect(item).toBeInTheDocument();
  });
  test('debería renderizar el componente large', () => {
    const { container } = render(
      <Illustration name="SeeYouSoon" size="large" />,
    );
    const item = container.querySelector("[height='500']") as HTMLImageElement;
    expect(item).toBeInTheDocument();
  });
  test('debería renderizar el componente con color primary', () => {
    const { container } = render(
      <Illustration name="SeeYouSoon" color="primary" />,
    );
    const item = container.querySelector(
      "[fill='#00ACC1']",
    ) as HTMLImageElement;
    expect(item).toBeInTheDocument();
  });
});
