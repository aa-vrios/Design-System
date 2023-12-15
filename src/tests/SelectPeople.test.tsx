/* eslint-disable @typescript-eslint/no-empty-function */
import React from 'react';
import { SelectPeople } from '../componentes';
import { render, queryByTestId } from '@testing-library/react';
import '@testing-library/jest-dom';

const props = {
  persons: { adults: 0, children: 0, babies: 0, total: 0, mascotas: false },
  aceptaMascotas: true,
  handleClose: console.log,
  changeProps: console.log,
};

describe('testeo de componente SelectPeople', () => {
  test('debería renderizar el componente SelectPeople en el documento', () => {
    const { container } = render(
      <SelectPeople typologyMaxCapacity={6} {...props} />,
    );
    const element = container.querySelector('.MuiPaper-root');
    expect(element).toBeInTheDocument();
  });
});
describe('Testing typology text no render', () => {
  test('deberia no aparcer el texto de capacidad de personas', () => {
    const { container } = render(
      <SelectPeople typologyMaxCapacity={0} {...props} />,
    );

    return expect(
      queryByTestId(container, 'TipologyMaxCapacity'),
    ).not.toBeInTheDocument();
  });
});
