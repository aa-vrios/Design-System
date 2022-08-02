import React from 'react';
import Valoration from '../componentes/Valoration/index';
import { render } from '@testing-library/react';
import '@testing-library/jest-dom';

describe('Valoration Test', () => {
  test('Valoracion Texto', () => {
    const { container } = render(
      <Valoration listItemText={{ primary: 'hola', secondary: 'hola' }} />,
    );
    const item = container.querySelector('.MuiListItemText-multiline');
    expect(item?.classList.contains('MuiListItemText-multiline')).toBe(true);
  });
  test('Valoracion Avatar', () => {
    const { container } = render(
      <Valoration iconAvatar={{ children: 'MO' }} />,
    );
    const item = container.querySelector('.MuiListItemAvatar-root');
    expect(item?.classList.contains('MuiListItemAvatar-root')).toBe(true);
  });
  test('Valoracion Rating', () => {
    const { container } = render(<Valoration ratingNumber={4} />);
    const item = container.querySelector('.MuiRating-root');
    expect(item?.classList.contains('MuiRating-root')).toBe(true);
  });
  test('Valoracion Comentario', () => {
    const { container } = render(<Valoration coment="hola" />);
    const item = container.querySelector('.MuiTypography-root');
    expect(item?.classList.contains('MuiTypography-root')).toBe(true);
  });
});
