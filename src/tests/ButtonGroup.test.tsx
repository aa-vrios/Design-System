import React from 'react';
import { ButtonGroup } from '../componentes';
import { render } from '@testing-library/react';
import '@testing-library/jest-dom';

describe('testeo de componente ButtonGroup', () => {
  test('debería renderizar el componente grid en el documento', () => {
    const { container } = render(<ButtonGroup />);
    const element = container.querySelector('.MuiButtonGroup-root');
    expect(element).toBeInTheDocument();
  });
});
