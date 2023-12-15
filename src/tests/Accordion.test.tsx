import React from 'react';
import { Accordion } from '../componentes';
import { render } from '@testing-library/react';
import '@testing-library/jest-dom';

const defaultProps = {
  accordionProps: [
    {
      title: 'Bienvenidos',
      subtitle: 'Hola amigos',
      body: 'lorem ipsum dolor',
    },
    {
      title: 'Bienvenidos',
      subtitle: 'Hola amigos',
      body: 'lorem ipsum dolor',
    },
  ],
};

describe('testeo del componente Accordion', () => {
  test('debería renderizar el componente en el documento', () => {
    const { container } = render(
      <Accordion accordionProps={defaultProps.accordionProps} />,
    );
    const element = container.querySelector('.MuiAccordion-root');
    expect(element).toBeInTheDocument();
  });
});
