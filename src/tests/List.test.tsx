import React from 'react';
import { List } from '../componentes';
import DeleteIcon from '@mui/icons-material/Delete';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { EmailOutlined } from '@mui/icons-material';

// TODO: Tests if adding avatar and primaryIcon together doesn't make primaryIcon render

describe('content', () => {
  test('Se renderiza el texto primary', () => {
    const { container } = render(<List content={[{ children: 'primary' }]} />);
    const item = container.querySelector('.MuiListItem-root');
    expect(item?.classList.contains('MuiListItem-root')).toBe(true);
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
    const item = container.querySelector('.MuiListItem-root');
    expect(item?.classList.contains('MuiListItem-root')).toBe(true);
  });
  test('Se renderiza el avatar', () => {
    const { container } = render(
      <List title={'Título'} content={[{ avatar: { children: 'MO' } }]} />,
    );
    const avatar = container.querySelector('.MuiListItemAvatar-root');
    expect(avatar).toHaveClass('MuiListItemAvatar-root');
  });
  test('Se renderiza el secondary icon', () => {
    const { container } = render(
      <List content={[{ secondaryAction: <DeleteIcon /> }]} />,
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
            avatar: { children: 'MO' },
            secondaryAction: <DeleteIcon />,
          },
        ]}
      />,
    );

    const item = container.querySelector('.MuiListItemAvatar-root');
    expect(item?.classList.contains('MuiListItemAvatar-root')).toBe(true);
  });
  test('it should render titulo', () => {
    const { container } = render(
      <List title={'subtitulo'} content={[{ avatar: { children: 'MO' } }]} />,
    );
    const item = container.querySelector('.MuiListItemAvatar-root');
    expect(item?.classList.contains('MuiListItemAvatar-root')).toBe(true);
  });
  test('it should only render avatar when primaryIcon and avatar are both passed as props', () => {
    const { container } = render(
      <List
        content={[
          { avatar: { children: 'MO' }, primaryIcon: <EmailOutlined /> },
        ]}
      />,
    );
    const avatar = container.querySelector('.MuiListItemAvatar-root');
    const primaryIcon = container.querySelector('.MuiSvgIcon-root');
    expect(avatar?.classList.contains('MuiListItemAvatar-root')).toBe(true);
    expect(primaryIcon?.classList.contains('.MuiSvgIcon-root')).toBe(undefined);
  });
  test('it should render image avatar', () => {
    const { container } = render(
      <List
        content={[
          {
            avatar: {
              src: 'https://cdn.pixabay.com/photo/2021/05/23/21/42/amogus-6277360_960_720.png',
            },
          },
        ]}
      />,
    );
    const img = container.querySelector('.MuiAvatar-img');
    expect(img?.classList.contains('MuiAvatar-img')).toBe(true);
  });
  test('it should render with prop outlined', () => {
    const { container } = render(
      <List
        content={[
          {
            avatar: {
              src: 'https://cdn.pixabay.com/photo/2021/05/23/21/42/amogus-6277360_960_720.png',
            },
            outlined: true,
            primaryContent: 'hola',
          },
        ]}
      />,
    );
    const outline = container.querySelector('.MuiListItem-padding');
    expect(outline?.classList.contains('MuiListItem-padding')).toBe(true);
  });
});
