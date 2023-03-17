import React from 'react';
import { Tooltip } from '..';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import Typography from '../componentes/Typography';

describe('Tooltip', () => {
  test('Default: Tooltip', () => {
    render(
      <Tooltip title="Soy un tooltip" placement="right">
        <Typography display="inline">Tooltip!</Typography>
      </Tooltip>,
    );
    const text = screen.getByText('Tooltip!');
    expect(text).toBeInTheDocument();
  });
});
