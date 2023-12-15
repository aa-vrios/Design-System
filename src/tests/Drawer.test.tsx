import React from 'react';
import { Drawer } from '../componentes';
import { Button } from '../componentes';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';

const props = {
  children: <Button>Botón</Button>,
};

describe('testeo de componente Drawer', () => {
  test('el componente debería existir en el documento y recibir children', () => {
    render(<Drawer variant="permanent" children={props.children} />);
    const button = screen.getByRole('button');
    expect(button.className.includes('MuiButton')).toBe(true);
  });
});
