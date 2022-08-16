import React from 'react';
import Progress from '../componentes/Progress';
import { render } from '@testing-library/react';
import '@testing-library/jest-dom';

describe('Progress component test', () => {
  test('Component renderizes', () => {
    const { getByRole } = render(<Progress shape="circular" />);
    expect(getByRole('progressbar')).toBeInTheDocument();
  });
  test('Selecting shape prop "linear"', () => {
    const { getByRole } = render(<Progress shape="linear" />);
    expect(getByRole('progressbar')).toHaveClass('MuiLinearProgress-root');
  });
});
