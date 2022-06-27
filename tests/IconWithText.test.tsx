import React from 'react';
import IconWithText from '../src/componentes/IconWithText';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';

const props = {
  icon: <ExpandMoreIcon />,
  children: 'Label',
};

describe('testeo de componente IconWithText', () => {
  test('el componente debería existir en el documento', () => {
    const { container } = render(
      <IconWithText
        icon={props.icon}
        children={props.children}
        anchor="left"
      />,
    );
    const component = container.querySelector('div');
    expect(component).toHaveClass('MuiBox-root');
  });

  test('el componente debería tener un icono', () => {
    const { container } = render(
      <IconWithText
        icon={props.icon}
        children={props.children}
        anchor="left"
      />,
    );
    const component = container.querySelector('svg');
    expect(component).toHaveClass('MuiSvgIcon-root');
  });

  test('el componente debería tener un link', () => {
    render(
      <IconWithText
        icon={props.icon}
        children={props.children}
        anchor="left"
      />,
    );
    const link = screen.getByText('Label');
    expect(link).toHaveClass('MuiLink-root');
  });

  test('el componente debería renderizar con el texto a la derecha del icono', () => {
    const { getByTestId } = render(
      <IconWithText
        icon={props.icon}
        children={props.children}
        anchor="right"
        testid="right"
      />,
    );
    expect(getByTestId('right')).toBeDefined();
  });

  test('el componente debería renderizar con el texto a la izquierda del icono', () => {
    const { getByTestId } = render(
      <IconWithText
        icon={props.icon}
        children={props.children}
        anchor="left"
        testid="left"
      />,
    );
    expect(getByTestId('left')).toBeDefined();
  });

  test('el componente debería renderizar con el texto abajo del icono', () => {
    const { getByTestId } = render(
      <IconWithText
        icon={props.icon}
        children={props.children}
        anchor="bottom"
        testid="bottom"
      />,
    );
    expect(getByTestId('bottom')).toBeDefined();
  });
});
