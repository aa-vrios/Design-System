import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import Dialog from '../componentes/Dialog/index';
import '@testing-library/jest-dom';

describe('Dialog', () => {
  const defaultProps = {
    open: true,
    title: 'Test Dialog',
    onClose: jest.fn(),
    children: <p>Dialog content</p>,
  };

  test('renders dialog with title and content', () => {
    render(<Dialog {...defaultProps} />);

    expect(screen.getByTestId('dialog')).toBeInTheDocument();
    expect(screen.getByText('Test Dialog')).toBeInTheDocument();
    expect(screen.getByText('Dialog content')).toBeInTheDocument();
  });

  test('calls onClose when close button is clicked', () => {
    render(<Dialog {...defaultProps} />);

    const closeButton = screen.getByLabelText('Cerrar diálogo');
    fireEvent.click(closeButton);

    expect(defaultProps.onClose).toHaveBeenCalledTimes(1);
  });

  test('renders actions if provided', () => {
    const actions = [
      <button key="1">Action 1</button>,
      <button key="2">Action 2</button>,
    ];
    render(<Dialog {...defaultProps} actions={actions} />);

    expect(screen.getByText('Action 1')).toBeInTheDocument();
    expect(screen.getByText('Action 2')).toBeInTheDocument();
  });

  test('does not render when open is false', () => {
    render(<Dialog {...defaultProps} open={false} />);

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  test('renders Spinner when loading is true', () => {
    render(<Dialog {...defaultProps} loading />);

    expect(screen.queryByRole('status')).toBeInTheDocument();
    expect(screen.getByLabelText('Cargando...')).toBeInTheDocument();
  });
});
