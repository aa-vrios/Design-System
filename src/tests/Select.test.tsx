import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/extend-expect';
import Select, { ISelect } from '../componentes/Select';

const mockData = [
  { label: 'Bungalow', value: 1 },
  { label: 'Casa', value: 2 },
  { label: 'Complejo', value: 3 },
  { label: 'Dúplex', value: 4 },
];

const mockProps: ISelect = {
  nameOfTheKeyWithTheValue: 'id',
  nameOfTheKeyWithTheLabel: 'name',
  concatLabel: '',
  placeholder: 'Select an option',
  value: '',
  onChange: jest.fn(),
  name: 'test-select',
  data: mockData,
  error: false,
  campo: 'testCampo',
  variant: 'outlined',
  helperText: 'Helper text',
};

describe('Select Component', () => {
  it('renders correctly', () => {
    render(<Select {...mockProps} />);

    expect(screen.getByLabelText(mockProps.placeholder)).toBeInTheDocument();
  });

  it('displays error message when error prop is true', () => {
    render(<Select {...mockProps} error={true} />);

    expect(
      screen.getByText(`El campo ${mockProps.campo} es obligatorio`),
    ).toBeInTheDocument();
  });

  it('displays helper text', () => {
    render(<Select {...mockProps} />);

    expect(screen.getByText(mockProps.helperText)).toBeInTheDocument();
  });
});
