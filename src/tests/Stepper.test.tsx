import React from 'react';
import { Stepper } from '../componentes';
import { render } from '@testing-library/react';
import '@testing-library/jest-dom';

const steps = ['Resumen', 'Tus Datos', 'Confirmar'];
describe('Modal component', () => {
  test('Modal standard', () => {
    render(<Stepper activeStep={1} steps={steps} />);

    const stepper = document.querySelector('.MuiStepper-root');
    expect(stepper).toBeInTheDocument();
  });
});
