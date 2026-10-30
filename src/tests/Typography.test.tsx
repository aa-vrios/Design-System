import React from 'react';
import { Typography } from '../componentes';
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
    // MUI 6 alinea con var(--Typography-textAlign), que jsdom no resuelve
    expect(text).toHaveClass('MuiTypography-alignLeft');
  });
});
