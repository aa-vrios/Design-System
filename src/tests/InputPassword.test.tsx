import React from 'react';
import { InputPassword } from '../componentes';
import { render } from '@testing-library/react';
import '@testing-library/jest-dom';

describe('testeo de componente InputPassword', () => {
  const props = {
    label: 'Contraseña',
    value: 'password',
    onChange: () => {
      console.log('click');
    },
  };

  test('debería renderizar el componente InputPassword en el documento', () => {
    const { container } = render(
      <InputPassword
        variant="outlined"
        label={props.label}
        value={props.value}
        onChange={props.onChange}
      />,
    );

    const component = container.querySelector('input');
    expect(component).toBeInTheDocument();
  });

  test('el componente InputPassword debería dar error', () => {
    const { container } = render(
      <InputPassword
        variant="outlined"
        label={props.label}
        error={true}
        value={props.value}
        onChange={props.onChange}
      />,
    );

    const error = container.querySelector('label');
    expect(error).toHaveClass('Mui-error');
  });

  test('no debería renderizar el valor ingresado en InputPassword como type text, sino como password', () => {
    const { container } = render(
      <InputPassword
        variant="outlined"
        label={props.label}
        value={props.value}
        onChange={props.onChange}
      />,
    );

    const component = container.querySelector('input');
    expect(component).not.toHaveAttribute('type', 'text');
  });
});
