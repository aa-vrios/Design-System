import React from 'react';
import { Switch } from '../componentes';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';

describe('testeo de componente Switch', () => {
  test('debería renderizar el componente Switch en el documento', () => {
    const { container } = render(<Switch />);
    const element = container.querySelector('.MuiSwitch-root');
    expect(element).toBeInTheDocument();
  });
});
