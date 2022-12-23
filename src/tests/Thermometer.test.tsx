import React from 'react';
import { Thermometer } from '..';
import { render } from '@testing-library/react';
import '@testing-library/jest-dom';

describe('ThermomeTest', () => {
  test('Debería renderizar el componente Thermometer en el documento', () => {
    const { container } = render(<Thermometer number={1} />);
    const element = container.querySelector('.rectangle-container');
    expect(element).toBeInTheDocument();
  });
});
