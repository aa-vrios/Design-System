import React from 'react';
import { Divider } from '..';
import { render } from '@testing-library/react';
import '@testing-library/jest-dom';

describe('Divider', () => {
  test('Se renderiza el componente vertical y fullWidth', () => {
    const { container } = render(
      <Divider orientation="vertical" size="fullWidth" />,
    );
    const item = container.querySelector('.MuiDivider-vertical');
    expect(item?.classList.contains('MuiDivider-fullWidth')).toBeTruthy();
  });
  test('Se renderiza el componente horizontal y middle size', () => {
    const { container } = render(
      <Divider orientation="horizontal" size="middle" />,
    );
    const item = container.querySelector('.MuiDivider-middle');
    expect(item?.classList.contains('MuiDivider-middle')).toBeTruthy();
  });
  test('Se renderiza el componente horizontal y inset size', () => {
    const { container } = render(<Divider size="inset" />);
    const item = container.querySelector('.MuiDivider-inset');
    expect(item?.classList.contains('MuiDivider-inset')).toBeTruthy();
  });
});
