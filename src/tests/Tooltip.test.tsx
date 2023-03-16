import React from 'react';
import { Tooltip } from '..';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';

describe('Tooltip', () => {
  test('Default: Tooltip', () => {
    render(
      <Tooltip tooltipTitle={'Soy un tooltip'} tooltipPlacement="bottom">
        Soy un tooltip
      </Tooltip>,
    );
    const text = screen.getByText('Soy un tooltip');
    expect(text).toBeInTheDocument();
  });
});
