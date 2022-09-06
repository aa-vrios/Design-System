import React from 'react';
import { List } from '..';
import DeleteIcon from '@mui/icons-material/Delete';
import { render } from '@testing-library/react';
import '@testing-library/jest-dom';

describe('content', () => {
  test('Se renderiza el texto primary', () => {
    const { container } = render(
      <List listItemText={{ primary: 'primary' }} />,
    );
    const item = container.querySelector('.MuiListItemText-root');
    expect(item?.classList.contains('MuiListItemText-root')).toBe(true);
  });
  test('Se renderiza el texto primary y secondary', () => {
    const { container } = render(
      <List
        content={[<h2>hola</h2>, <p>esto es un parrafo</p>]}
        listItemText={{ primary: 'primary', secondary: 'secondary' }}
      />,
    );
    const item = container.querySelector('.MuiListItemText-multiline');
    expect(item?.classList.contains('MuiListItemText-multiline')).toBe(true);
  });
  test('Se renderiza el avatar', () => {
    const { container } = render(
      <List title={<h1>Titulo</h1>} iconAvatar={{ children: 'MO' }} />,
    );
    const avatar = container.querySelector('.MuiListItemAvatar-root');
    expect(avatar).toHaveClass('MuiListItemAvatar-root');
  });
  test('Se renderiza el secondary icon', () => {
    const { container } = render(
      <List
        secondaryIcon={{ children: <DeleteIcon />, edge: 'end' }}
        content={[<p>solo un parrafo</p>]}
      />,
    );
    const item = container.querySelector('.MuiListItemSecondaryAction-root');
    expect(item?.classList.contains('MuiListItemSecondaryAction-root')).toBe(
      true,
    );
  });
  test('Se renderiza el avatar y el secondary icon', () => {
    const { container } = render(
      <List
        secondaryIcon={{ children: <DeleteIcon />, edge: 'end' }}
        iconAvatar={{ children: 'MO' }}
      />,
    );

    const item = container.querySelector('.MuiListItemAvatar-root');
    expect(item?.classList.contains('MuiListItemAvatar-root')).toBe(true);
  });
  test('titulo', () => {
    const { container } = render(
      <List
        title={<h6>subtitulo</h6>}
        content={[
          <div>Esto es un div</div>,
          <p>esto es un parrafo</p>,
          <button> el boton</button>,
        ]}
        iconAvatar={{ children: 'MO' }}
      />,
    );
    const item = container.querySelector('.MuiListItemAvatar-root');
    expect(item?.classList.contains('MuiListItemAvatar-root')).toBe(true);
  });
});
