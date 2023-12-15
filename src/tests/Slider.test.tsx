import React from 'react';
import { Slider } from '../componentes';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';

describe('testeo de componente Slider', () => {
  test('debería renderizar el componente Slider en el documento', () => {
    const { container } = render(<Slider />);
    const element = container.querySelector('.MuiSlider-root');
    expect(element).toBeInTheDocument();
  });
});
