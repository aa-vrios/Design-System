import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import NumberPoll from '../componentes/NumberPoll/NumberPoll';

describe('NumberPoll', () => {
  const mockHandleScore = jest.fn();

  it('renders the component correctly', () => {
    render(
      <NumberPoll
        text="Puntuá del 1 al 10"
        score={null}
        handleScore={mockHandleScore}
      />,
    );

    expect(screen.getByTestId('number-poll-container')).toBeInTheDocument();
    expect(screen.getByTestId('number-poll-title')).toHaveTextContent(
      'Puntuá del 1 al 10',
    );
    expect(screen.getAllByRole('button')).toHaveLength(10);
    expect(screen.getByTestId('number-poll-low-label')).toHaveTextContent(
      'Poco probable',
    );
    expect(screen.getByTestId('number-poll-high-label')).toHaveTextContent(
      'Muy probable',
    );
  });

  it('calls handleScore when a button is clicked', () => {
    render(
      <NumberPoll
        text="Puntuá del 1 al 10"
        score={null}
        handleScore={mockHandleScore}
      />,
    );

    const button = screen.getByTestId('number-poll-button-5');
    fireEvent.click(button);

    expect(mockHandleScore).toHaveBeenCalledWith(5);
  });

  it('highlights the selected button', () => {
    render(
      <NumberPoll
        text="Puntuá del 1 al 10"
        score={5}
        handleScore={mockHandleScore}
      />,
    );

    const button = screen.getByTestId('number-poll-button-5');
    expect(button).toHaveAttribute('aria-pressed', 'true');
  });

  it('displays an error message when error is true and no score is selected', () => {
    render(
      <NumberPoll
        text="Puntuá del 1 al 10"
        score={null}
        error={true}
        handleScore={mockHandleScore}
      />,
    );

    expect(screen.getByTestId('number-poll-error')).toHaveTextContent(
      'Selecciona una opción',
    );
  });

  it('does not display an error message when a score is selected', () => {
    render(
      <NumberPoll
        text="Puntuá del 1 al 10"
        score={5}
        error={true}
        handleScore={mockHandleScore}
      />,
    );

    expect(screen.queryByTestId('number-poll-error')).toBeNull();
  });
});
