/* eslint-disable @typescript-eslint/no-empty-function */
import React from 'react';
import { SelectPeople } from '..';
import { render } from '@testing-library/react';
import '@testing-library/jest-dom';

const props = { typologyMaxCapacity: 6 };

describe('testeo de componente SelectPeople', () => {
  test('debería renderizar el componente SelectPeople en el documento', () => {
    const { container } = render(
      <SelectPeople
        aceptaMascotas
        returnMascotas={() => {}}
        returnTotalPeople={() => {}}
        {...props}
      />,
    );
    const element = container.querySelector('.MuiPaper-root');
    expect(element).toBeInTheDocument();
  });
});
