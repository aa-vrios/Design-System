import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { Dialog, Button } from '../src';

const defaultProps = {
  header: 'Dialog title',
  body: 'content',
  actions: [<Button children="Ok" />, <Button children="Cancel" />],
  open: true,
};

describe('Dialog', () => {
  test('Extra Small Dialog', () => {
    render(<Dialog {...defaultProps} size="xs" />);
    const dialog = screen.getByRole('dialog');
    expect(window.getComputedStyle(dialog).width).toBe('444px');
  });
  test('Small Dialog', () => {
    render(<Dialog {...defaultProps} size="small" />);
    const dialog = screen.getByRole('dialog');
    expect(window.getComputedStyle(dialog).width).toBe('600px');
  });
  test('Medium Dialog', () => {
    render(<Dialog {...defaultProps} size="medium" />);
    const dialog = screen.getByRole('dialog');
    expect(window.getComputedStyle(dialog).width).toBe('900px');
  });
  test('Large Dialog', () => {
    render(<Dialog {...defaultProps} size="large" />);
    const dialog = screen.getByRole('dialog');
    expect(window.getComputedStyle(dialog).width).toBe('1200px');
  });
});
