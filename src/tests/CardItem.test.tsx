import React from 'react';
import CardItem from '../componentes/CardItem';
import { render } from '@testing-library/react';
import '@testing-library/jest-dom';

describe('Componente CardList', () => {
  test('Renderizar CardList', () => {
    const { container } = render(
      <CardItem
        width={'780px'}
        height={'192px'}
        direction={'row'}
        firstComponent={'a'}
        secondComponent={'B'}
        thirdComponent={null}
      />,
    );
    const component = container.querySelector('.MuiBox-root');
    expect(component).toBeInTheDocument();
  });
});
