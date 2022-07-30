import React from 'react';
import Typography from '../src/componentes/Typography';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';

describe('Typography', () => {
  test('Default: Text appears', () => {
    render(<Typography>This is a text</Typography>);
    const text = screen.getByTestId('typography');
    expect(text).toBeInTheDocument();
  });
  test('Variant h1', () => {
    render(<Typography variant="h1">This is a text</Typography>);
    const title = screen.getByRole('heading');
    expect(title).toBeInTheDocument();
  });

  test('Align left', () => {
    render(<Typography align="left">This is a text</Typography>);
    const text = screen.getByTestId('typography');
    expect(text).toHaveStyle('text-align: left');
  });
});
