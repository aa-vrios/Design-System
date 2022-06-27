import React from 'react';
import Link from '../src/componentes/Link/Index';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';

describe('Link', () => {
  test('variantPrimaryUnderlineAlways', () => {
    render(
      <Link color="primary" underline="always">
        Link
      </Link>,
    );
    const link = screen.getByTestId('link');
    expect(link).toHaveStyle('color: #1976d2;');
    expect(link.className.includes('underlineAlways')).toBe(true);
  });
  test('variantPrimaryUnderlineHover', () => {
    render(
      <Link color="primary" underline="hover">
        Link
      </Link>,
    );
    const link = screen.getByTestId('link');
    expect(link).toHaveStyle('color: #1976d2;');
    expect(link.className.includes('underlineHover')).toBe(true);
  });
  test('variantPrimaryUnderlineNone', () => {
    render(
      <Link color="primary" underline="none">
        Link
      </Link>,
    );
    const link = screen.getByTestId('link');
    expect(link).toHaveStyle('color: #1976d2;');
    expect(link.className.includes('underlineNone')).toBe(true);
  });
  test('variantInheritUnderlineAlways', () => {
    render(
      <Link color="inherit" underline="always">
        Link
      </Link>,
    );
    const link = screen.getByTestId('link');
    expect(link).toHaveStyle('color: inherit;');
    expect(link.className.includes('underlineAlways')).toBe(true);
  });
  test('variantInheritUnderlineHover', () => {
    render(
      <Link color="inherit" underline="hover">
        Link
      </Link>,
    );
    const link = screen.getByTestId('link');
    expect(link).toHaveStyle('color: inherit;');
    expect(link.className.includes('underlineHover')).toBe(true);
  });
  test('variantInheritUnderlineNone', () => {
    render(
      <Link color="inherit" underline="none">
        Link
      </Link>,
    );
    const link = screen.getByTestId('link');
    expect(link).toHaveStyle('color: inherit;');
    expect(link.className.includes('underlineNone')).toBe(true);
  });
});
