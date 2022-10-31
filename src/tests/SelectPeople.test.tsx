/* eslint-disable @typescript-eslint/no-empty-function */
import React from 'react';
import { SelectPeople } from '..';
import { render } from '@testing-library/react';
import '@testing-library/jest-dom';

const props = {
  typologyMaxCapacity: 6,
  persons: { adults: 0, children: 0, babies: 0, total: 0, mascotas: false },
  aceptaMascotas: true,
  handleClose: console.log,
  changeProps: console.log,
};

describe('testeo de componente SelectPeople', () => {
  test('debería renderizar el componente SelectPeople en el documento', () => {
    const { container } = render(<SelectPeople {...props} />);
    const element = container.querySelector('.MuiPaper-root');
    expect(element).toBeInTheDocument();
  });
});
