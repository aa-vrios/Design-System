import React from 'react';
import { BottomNavigation } from '..';
import { render } from '@testing-library/react';
import '@testing-library/jest-dom';

const defaultProps = {
  options: [
    {
      label: 'Home',
      icon: <div>Icon Home</div>,
    },
    {
      label: 'Favorites',
      icon: <div>Icon Favorites</div>,
    },
    {
      label: 'Profile',
      icon: <div>Icon Profile</div>,
    },
  ],
};

describe('testeo del componente BottonNavigation', () => {
  test('debería renderizar el componente en el documento', () => {
    const { container } = render(
      <BottomNavigation options={defaultProps.options} />,
    );
    const component = container.querySelector('div');
    expect(component).toHaveClass('MuiBottomNavigation-root');
  });
  test('debería mostrar la misma cantidad de hijos', () => {
    const { container } = render(
      <BottomNavigation options={defaultProps.options} />,
    );
    const buttons = container.querySelectorAll('button');
    console.log(buttons.length);
    expect(buttons.length).toBe(defaultProps.options.length);
  });
});
