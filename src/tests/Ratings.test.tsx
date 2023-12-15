import React from 'react';
import { Ratings } from '../componentes';
import { render } from '@testing-library/react';
import '@testing-library/jest-dom';

describe('Rating', () => {
  test('Stars rendering', () => {
    const { container } = render(<Ratings value={5} />);
    const item = container.querySelector('.MuiRating-root');
    expect(item?.classList.contains('MuiRating-root')).toBe(true);
  });
  test('Read only rendering', () => {
    const { container } = render(<Ratings value={5} readOnly />);
    const item = container.querySelector('.MuiRating-readyOnly');
    expect(item?.classList.contains('MuiRating-readyOnly')).toBe(true);
  });
});
