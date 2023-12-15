import React from 'react';
import { Divider, SIZE_DIVIDER, ORIENTARION_DIVIDER } from '../componentes';
import { render } from '@testing-library/react';
import '@testing-library/jest-dom';

describe('Divider', () => {
  test('Se renderiza el componente vertical y fullWidth', () => {
    const { container } = render(
      <Divider
        orientation={ORIENTARION_DIVIDER.VERTICAL}
        size={SIZE_DIVIDER.FULLWIDTH}
      />,
    );
    const item = container.querySelector('.MuiDivider-vertical');
    expect(item?.classList.contains('MuiDivider-fullWidth')).toBeTruthy();
  });
  test('Se renderiza el componente horizontal y middle size', () => {
    const { container } = render(
      <Divider
        orientation={ORIENTARION_DIVIDER.HORIZONTAL}
        size={SIZE_DIVIDER.MIDDLE}
      />,
    );
    const item = container.querySelector('.MuiDivider-middle');
    expect(item?.classList.contains('MuiDivider-middle')).toBeTruthy();
  });
  test('Se renderiza el componente horizontal e inset size', () => {
    const { container } = render(<Divider size={SIZE_DIVIDER.INSET} />);
    const item = container.querySelector('.MuiDivider-inset');
    expect(item?.classList.contains('MuiDivider-inset')).toBeTruthy();
  });
});
