import React from 'react';
import { Thermometer } from '../componentes';
import { render } from '@testing-library/react';
import '@testing-library/jest-dom';

describe('ThermomeTest', () => {
  test('Debería renderizar el componente Thermometer en el documento', () => {
    const { getByTestId } = render(<Thermometer number={1} />);
    const element = getByTestId('thermometer');
    expect(element).toBeInTheDocument();
  });
  test('Debería renderizar el componente ThermometerDissabled en el documento', () => {
    const { getByTestId } = render(
      <Thermometer number={1} variant="dissabled" />,
    );
    const element = getByTestId('thermometer-dissabled');
    expect(element).toBeInTheDocument();
  });
});
