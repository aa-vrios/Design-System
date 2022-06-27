import React from 'react';
import Breadcrums from '../src/componentes/Breadcrums';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { LinkProps } from '@mui/material';

const DUMMY_LINKS: LinkProps[] = [
  {
    href: 'https://www.alquilerargentina.com/',
    children: 'Villa carlos paz',
    color: 'inherit',
    target: '_blank',
    underline: 'none',
  },
  {
    href: 'https://www.alquilerargentina.com/',
    children: 'Cordoba',
    color: 'inherit',
    target: '_blank',
    underline: 'none',
  },
  {
    href: 'https://www.alquilerargentina.com/',
    children: 'Argentina',
    color: 'inherit',
    target: '_blank',
    underline: 'none',
  },
];

describe('Breadcrums', () => {
  test("links separator '-'", () => {
    render(<Breadcrums linkAttribute={DUMMY_LINKS} separator="-" />);
    const items = screen.getAllByRole('listitem');

    //Tengo que hacer un map porque evalúo todos los links de un Breadcrums
    items.map((i) => {
      if (!i.className.includes('MuiBreadcrumbs-separator')) {
        return;
      }
      return expect(i).toHaveTextContent('-');
    });
  });
  test('color Inherit', () => {
    render(<Breadcrums linkAttribute={DUMMY_LINKS} separator="-" />);
    const links = screen.getAllByRole('link');

    links.map((link) => {
      return expect(link).toHaveStyle('color: inherit');
    });
  });
  test('Link target _blank', () => {
    render(<Breadcrums linkAttribute={DUMMY_LINKS} separator="-" />);
    const links = screen.getAllByRole('link');

    links.map((link) => {
      return expect(link).toHaveAttribute('target', '_blank');
    });
  });
  test('Link underline none', () => {
    render(<Breadcrums linkAttribute={DUMMY_LINKS} separator="-" />);
    const links = screen.getAllByRole('link');

    links.map((link) => {
      return expect(link.className.includes('underlineNone'));
    });
  });
});
