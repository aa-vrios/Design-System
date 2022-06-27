import React from 'react';
import Input from '../src/componentes/Input/index';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';

const dummyOnClick = () => {
  console.log('toco');
};

describe('Input component', () => {
  test('Todos los inputs son Outlined', () => {
    render(<Input variant="outlined" onChange={dummyOnClick} value=""></Input>);
    const input = screen.getByRole('textbox');
    expect(input.className.includes('Outlined')).toBe(true);
  });
  test('Se pone en rojo cuando hay error', () => {
    render(<Input error={true} onChange={dummyOnClick} value=""></Input>);
    const errorDiv = screen.getByRole('textbox').parentElement; //Como no hay Role para el Div, busque el elemento padre del input
    expect(errorDiv?.className.includes('Mui-error')).toBe(true);
  });
  test('Muestra el Helper Text cuando hay error', () => {
    render(
      <Input
        error={true}
        helperText="helper text"
        onChange={dummyOnClick}
        value=""
      ></Input>,
    );
    const helperText = screen.getByText('helper text');
    expect(helperText).toBeInTheDocument();
  });
  test('Label disabled', () => {
    render(<Input disabled={true} onChange={dummyOnClick} value=""></Input>);
    const textFieldDiv = screen.getByRole('textbox').parentElement;
    expect(textFieldDiv?.className.includes('disabled')).toBe(true);
  });
  test('Value incorporado', () => {
    render(<Input value="value" onChange={dummyOnClick}></Input>);
    const inputValue = screen.getByDisplayValue('value');
    expect(inputValue).not.toBe(undefined || null);
  });
  test('Muestra helper text cuando no hay error', () => {
    render(
      <Input helperText="helper text" onChange={dummyOnClick} value=""></Input>,
    );
    const helperText = screen.getByText('helper text');
    expect(helperText).toBeInTheDocument();
  });
});
