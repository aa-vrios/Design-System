import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { Tooltip } from '@mui/material';

describe('Tooltip component', () => {
  test('should show the tooltip when hovering over the child element', () => {
    const tooltipText = 'This is a tooltip';
    const childText = 'Hover over me';
    render(
      <Tooltip title={tooltipText}>
        <p data-testid="text">{childText}</p>
      </Tooltip>,
    );
    const childElement = screen.getByTestId('text');

    // Wait for the tooltip to appear
    const tooltip = screen.findByRole('div', { name: 'tooltip' });
    fireEvent.mouseEnter(childElement);

    expect(tooltip).toBeTruthy();
  });
});
