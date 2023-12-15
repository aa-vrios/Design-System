import React from 'react';
import { EmptyState } from '../componentes';
import { fireEvent, render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';

describe('EmptyState component test suite', () => {
  test('It renders EmptyState', () => {
    const { container } = render(
      <EmptyState
        illustrationProps={{
          name: 'FliyingKite',
          color: 'primary',
        }}
        title="Title empty state"
        body="Lorem ipsum dolor sit amet consectetur."
      />,
    );
    const item = container.querySelector('.MuiBox-root');
    expect(item?.classList.contains('MuiBox-root')).toBeTruthy();
  });

  test('It renders EmptyState with a button', () => {
    const { container } = render(
      <EmptyState
        illustrationProps={{
          name: 'FliyingKite',
          color: 'primary',
        }}
        title="Title empty state"
        body="Lorem ipsum dolor sit amet consectetur."
        buttonProps={{ variant: 'contained', children: 'Label' }}
      />,
    );
    const item = container.querySelector('button');
    expect(item?.classList.contains('MuiButton-root')).toBeTruthy();
  });
  test('It renders EmptyState with a button that has a callback', () => {
    const func = jest.fn(() => console.log('Whoohoo!'));
    render(
      <EmptyState
        illustrationProps={{
          name: 'FliyingKite',
          color: 'primary',
        }}
        title="Title empty state"
        body="Lorem ipsum dolor sit amet consectetur."
        buttonProps={{
          variant: 'contained',
          children: 'Label',
          onClick: func,
        }}
      />,
    );
    const button = screen.getByText('Label');
    fireEvent.click(button);
    expect(func).toHaveBeenCalled();
  });
});
