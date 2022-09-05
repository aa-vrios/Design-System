import React from 'react';
import { List } from '..';
import DeleteIcon from '@mui/icons-material/Delete';
import { render } from '@testing-library/react';
import '@testing-library/jest-dom';

describe('content', () => {
  test('Se renderiza el texto primary', () => {
    const { container } = render(
      <List content={[{ listItemText: { primary: 'primary' } }]} />,
    );
    const item = container.querySelector('.MuiListItemText-root');
    expect(item?.classList.contains('MuiListItemText-root')).toBe(true);
  });
  test('Se renderiza el texto primary y secondary', () => {
    const { container } = render(
      <List
        content={[{ listItemText: { primary: 'primary', secondary: 'dsfds' } }]}
      />,
    );
    const item = container.querySelector('.MuiListItemText-multiline');
    expect(item?.classList.contains('MuiListItemText-multiline')).toBe(true);
  });
  test('Se renderiza el avatar', () => {
    const { container } = render(
      <List title={{ iconAvatar: { children: 'MO' } }} />,
    );
    const avatar = container.querySelector('.MuiListItemAvatar-root');
    expect(avatar).toHaveClass('MuiListItemAvatar-root');
  });
  test('Se renderiza el secondary icon', () => {
    const { container } = render(
      <List
        content={[{ secondaryIcon: { children: <DeleteIcon />, edge: 'end' } }]}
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
            secondaryIcon: { children: <DeleteIcon />, edge: 'end' },
            iconAvatar: { children: 'MO' },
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
        title={{
          secondaryIcon: { children: <DeleteIcon />, edge: 'end' },
          iconAvatar: { children: 'MO' },
        }}
        content={[
          {
            secondaryIcon: { children: <DeleteIcon />, edge: 'end' },
            iconAvatar: { children: 'MO' },
          },
        ]}
      />,
    );
    const item = container.querySelector('.MuiListItemAvatar-root');
    expect(item?.classList.contains('MuiListItemAvatar-root')).toBe(true);
  });
});
