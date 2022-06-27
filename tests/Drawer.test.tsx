import React from 'react';
import Drawer from '../src/componentes/Drawer';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { Button } from '@mui/material';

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
