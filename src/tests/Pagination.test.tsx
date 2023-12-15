import React from 'react';
import { Pagination } from '../componentes';
import { render } from '@testing-library/react';
import '@testing-library/jest-dom';

describe('testeo del componente Pagination', () => {
  test('debería renderizar el componente en el documento', () => {
    const { container } = render(<Pagination />);
    const element = container.querySelector('.MuiPagination-ul');
    expect(element).toBeInTheDocument();
  });
});
