import React from 'react';
import { IconWithAnimatedText } from '../componentes';
import { fireEvent, render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import DeleteOutline from '@mui/icons-material/DeleteOutline';

const props = {
  icon: <DeleteOutline />,
  children: '¿Eliminar?',
};

describe('testeo de componente IconWithAnimatedText', () => {
  test('componente se renderiza', () => {
    render(
      <IconWithAnimatedText
        icon={props.icon}
        children={props.children}
        anchor="left"
        onClick={() => {
          console.log('click!');
        }}
      />,
    );
    const component = screen.getByRole('button');
    expect(component).toBeInTheDocument();
  });
  test('El texto aparece cuando se clickea una vez', async () => {
    render(
      <IconWithAnimatedText
        icon={props.icon}
        children={props.children}
        anchor="left"
        onClick={() => {
          console.log('click!');
        }}
      />,
    );
    const button = screen.getByRole('button');
    fireEvent.click(button);
    const text = screen.getByText('¿Eliminar?');
    expect(text).toBeInTheDocument();
  });
});
