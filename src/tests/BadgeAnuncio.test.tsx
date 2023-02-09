import React from 'react';
import { render, screen } from '@testing-library/react';
import BadgeAnuncio from './../componentes/BadgeAnuncio';
import { BadgeTypes } from './../componentes/BadgeAnuncio';
import '@testing-library/jest-dom';

const props = {
  badge: BadgeTypes.gold,
  text: 'Gold',
  background: true,
  size: 'small' as const,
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
  it('render background BadgeAnuncio', () => {
    const { container } = render(<BadgeAnuncio {...props} />);
    const item = container.querySelector('.MuiGrid-root');
    expect(item).toHaveStyle('background-color: #fafafa;');
  });
  it('render a small BadgeAnuncio', () => {
    const { container } = render(<BadgeAnuncio {...props} />);
    const item = container.querySelector('[anchor="left"]');
    expect(item).toHaveStyle('font-size: 12px;');
  });
});
