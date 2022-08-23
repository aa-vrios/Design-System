import React from 'react';
import { EmptyState, Button } from '..';
import { render } from '@testing-library/react';
import '@testing-library/jest-dom';

describe('Rating', () => {
  test('It renders EmptyState', () => {
    const { container } = render(
      <EmptyState
        illustration=""
        title="Title empty state"
        body="Lorem ipsum dolor sit amet consectetur."
      />,
    );
    const item = container.querySelector('.MuiGrid-root');
    expect(item?.classList.contains('MuiGrid-container')).toBe(true);
  });

  test('It renders EmptyState with a button', () => {
    const { container } = render(
      <EmptyState
        illustration=""
        title="Title empty state"
        body="Lorem ipsum dolor sit amet consectetur."
        button={<Button variant="contained" children="Label" />}
      />,
    );
    const item = container.querySelector('button');
    expect(item?.classList.contains('MuiButton-root')).toBe(true);
  });
});
