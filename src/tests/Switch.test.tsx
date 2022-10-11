import React from 'react';
import { Switch } from '..';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';

describe('testeo de componente Slider', () => {
  test('debería renderizar el componente Slider en el documento', () => {
    const { container } = render(<Switch />);
    const element = container.querySelector('.MuiSwitch-root');
    expect(element).toBeInTheDocument();
  });
});
