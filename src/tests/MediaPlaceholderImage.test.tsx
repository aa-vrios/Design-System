import React from 'react';
import { MediaPlaceholderImage } from '../componentes';
import { render } from '@testing-library/react';
import '@testing-library/jest-dom';

describe('MediaPlaceholderImage component test', () => {
  test('Component renderizes', () => {
    const { container } = render(<MediaPlaceholderImage />);
    const element = container.querySelector('.MuiSvgIcon-root');
    expect(element).toBeInTheDocument();
  });
});
