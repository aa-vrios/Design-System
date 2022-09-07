import React from 'react';
import { List } from '..';
import DeleteIcon from '@mui/icons-material/Delete';
import { render } from '@testing-library/react';
import '@testing-library/jest-dom';

describe('content', () => {
  test('Se renderiza el texto primary', () => {
    const { container } = render(<List content={[{ children: 'primary' }]} />);
    const item = container.querySelector('.MuiListItemText-root');
    expect(item?.classList.contains('MuiListItemText-root')).toBe(true);
  });
  test('Se renderiza el texto primary y secondary', () => {
    const { container } = render(
      <List
        content={[
          <p>Esto es un parrafo</p>,
          <h2>Esto es un titulo</h2>,
          <span>es un span</span>,
        ]}
      />,
    );
    const item = container.querySelector('.MuiListItemText-root');
    expect(item?.classList.contains('MuiListItemText-root')).toBe(true);
  });
  test('Se renderiza el avatar', () => {
    const { container } = render(
      <List
        title={<h1>Titulo</h1>}
        content={[{ iconAvatar: { children: 'MO' } }]}
      />,
    );
    const avatar = container.querySelector('.MuiListItemAvatar-root');
    expect(avatar).toHaveClass('MuiListItemAvatar-root');
  });
  test('Se renderiza el secondary icon', () => {
    const { container } = render(
      <List
        content={[
          <p>solo un parrafo</p>,
          { secondaryIcon: { children: <DeleteIcon />, edge: 'end' } },
        ]}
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
        content={[
          {
            iconAvatar: { children: 'MO' },
            secondaryIcon: { children: <DeleteIcon />, edge: 'end' },
          },
        ]}
      />,
    );

    const item = container.querySelector('.MuiListItemAvatar-root');
    expect(item?.classList.contains('MuiListItemAvatar-root')).toBe(true);
  });
  test('titulo', () => {
    const { container } = render(
      <List
        title={<h6>subtitulo</h6>}
        content={[{ iconAvatar: { children: 'MO' } }]}
      />,
    );
    const item = container.querySelector('.MuiListItemAvatar-root');
    expect(item?.classList.contains('MuiListItemAvatar-root')).toBe(true);
  });
});
