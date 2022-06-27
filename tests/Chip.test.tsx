import React from 'react';
import Chips from '../src/componentes/Chip/index';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import FaceIcon from '@mui/icons-material/Face';

describe('ChipTest', () => {
  test('Primary Color', () => {
    render(<Chips data-testid="chip-btn" color="primary"></Chips>);
    const chip = screen.getByTestId('chip-btn');
    expect(chip.className.includes('color')).toBe(true);
  });
  test('Outlined variante', () => {
    render(<Chips data-testid="chip-btn" variant="outlined"></Chips>);
    const chip = screen.getByTestId('chip-btn');
    expect(chip.className.includes('outlined')).toBe(true);
  });
  test('Icon variante', () => {
    const { container } = render(
      <Chips
        data-testid="chip-btn"
        variant="outlined"
        icon={<FaceIcon />}
      ></Chips>,
    );
    const svg = container.querySelector('.MuiChip-icon');
    expect(svg?.classList.contains('MuiChip-icon')).toBe(true);
  });
  test('Clickeable variante', () => {
    render(<Chips data-testid="chip-btn" variant="outlined" clickable></Chips>);
    const chip = screen.getByTestId('chip-btn');
    expect(chip.className.includes('clickable')).toBe(true);
  });
  test('Delete variante', () => {
    const handleClick = () => {
      alert('Click');
    };
    render(
      <Chips
        data-testid="chip-btn"
        variant="outlined"
        onDelete={handleClick}
      ></Chips>,
    );
    const chip = screen.getByTestId('chip-btn');
    expect(chip.className.includes('MuiChip-deletable')).toBe(true);
  });
});
