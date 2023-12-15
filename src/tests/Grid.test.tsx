import React from 'react';
import { Grid } from '../componentes';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';

describe('testeo de componente Grid', () => {
  test('debería renderizar el componente grid en el documento', () => {
    render(<Grid data-testid="custom-element" />);
    const element = screen.getByTestId('custom-element');
    expect(element).toBeInTheDocument();
  });
});
