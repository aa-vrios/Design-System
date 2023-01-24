import React from 'react';
import { render } from '@testing-library/react';
import BadgeAnuncio from './../componentes/BadgeAnuncio';
import { BadgeTypes } from './../componentes/BadgeAnuncio';
import '@testing-library/jest-dom';

const props = {
  badge: BadgeTypes.gold,
  text: 'Gold',
};

describe('BadgeAnuncio', () => {
  it('renders BadgeAnuncio text', () => {
    const { container } = render(<BadgeAnuncio {...props} />);
    const item = container.querySelector('.MuiGrid-root');
    expect(item).toBeInTheDocument();
  });
  it('render icon BadgeAnuncio', () => {
    const { container } = render(<BadgeAnuncio {...props} />);
    const item = container.querySelector('.MuiSvgIcon-root');
    expect(item).toBeInTheDocument();
  });
});
