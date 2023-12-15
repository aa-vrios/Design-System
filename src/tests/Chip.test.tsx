import React from 'react';
import { Chip } from '../componentes';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import FaceIcon from '@mui/icons-material/Face';

describe('ChipTest', () => {
  test('Primary Color', () => {
    render(<Chip data-testid="chip-btn" color="primary"></Chip>);
    const chip = screen.getByTestId('chip-btn');
    expect(chip.className.includes('color')).toBe(true);
  });
  test('Outlined variante', () => {
    render(<Chip data-testid="chip-btn" variant="outlined"></Chip>);
    const chip = screen.getByTestId('chip-btn');
    expect(chip.className.includes('outlined')).toBe(true);
  });
  test('Icon variante', () => {
    const { container } = render(
      <Chip
        data-testid="chip-btn"
        variant="outlined"
        icon={<FaceIcon />}
      ></Chip>,
    );
    const svg = container.querySelector('.MuiChip-icon');
    expect(svg?.classList.contains('MuiChip-icon')).toBe(true);
  });
  test('Clickeable variante', () => {
    render(<Chip data-testid="chip-btn" variant="outlined" clickable></Chip>);
    const chip = screen.getByTestId('chip-btn');
    expect(chip.className.includes('clickable')).toBe(true);
  });
  test('Delete variante', () => {
    const handleClick = () => {
      alert('Click');
    };
    render(
      <Chip
        data-testid="chip-btn"
        variant="outlined"
        onDelete={handleClick}
      ></Chip>,
    );
    const chip = screen.getByTestId('chip-btn');
    expect(chip.className.includes('MuiChip-deletable')).toBe(true);
  });
});
