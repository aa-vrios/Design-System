import React from 'react';
import { Select } from '../componentes';
import { ISelect } from '../componentes/Select/index';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';

//Se definen data y variables default para pasar al componente
const selectTipo = [
  { label: 'Bungalow', value: 1 },
  { label: 'Casa', value: 2 },
  { label: 'Complejo', value: 3 },
  { label: 'Dúplex', value: 4 },
];

const defaultProps: ISelect = {
  name: 'tipo',
  value: '',
  placeholder: 'Tipo de alojamiento',
  onChange: () => {
    console.log('apreto');
  },
  nameOfTheKeyWithTheValue: 'label',
  nameOfTheKeyWithTheLabel: 'label',
  data: selectTipo,
  concatLabel: '',
  error: false,
  campo: '',
  variant: undefined,
  helperText: '',
};

describe('Select component', () => {
  test('Select standard', () => {
    render(<Select {...{ ...defaultProps, variant: 'standard' }} />);

    const select = screen.getByRole('button');
    expect(select.className.includes('MuiSelect-standard')).toBe(true);
  });
  test('Select Filled con Error', () => {
    render(
      <Select
        {...{ ...defaultProps, variant: 'filled', error: true }}
      ></Select>,
    );

    const select = screen.getByRole('button');
    expect(select.className.includes('MuiSelect-filled')).toBe(true);

    const errorHelperText = screen.getByText('El campo es obligatorio');
    expect(errorHelperText).toBeInTheDocument();
  });
  test('Select Outlined con helper text', () => {
    render(
      <Select
        {...{ ...defaultProps, variant: 'outlined', helperText: 'helper text' }}
      ></Select>,
    );

    const select = screen.getByRole('button');
    expect(select.className.includes('MuiSelect-outlined')).toBe(true);

    const helperText = screen.getByText('helper text');
    expect(helperText).toBeInTheDocument();
  });
});
