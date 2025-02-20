import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import SurveyModal from '../componentes/SurveyModal';
import '@testing-library/jest-dom';

const mockProps = {
  selected: 0,
  onError: false,
  nextScreen: false,
  messageValue: '',
  finish: false,
  title: '¿Cómo calificarías tu experiencia?',
  buttonText: 'Siguiente',
  handleSelect: jest.fn(),
  onNext: jest.fn(),
  handleFinish: jest.fn(),
  handleChange: jest.fn(),
  handleClose: jest.fn(),
};

describe('SurveyModal Component', () => {
  test('renders modal with title and buttons', () => {
    render(<SurveyModal {...mockProps} />);
    expect(
      screen.getByText('¿Cómo calificarías tu experiencia?'),
    ).toBeInTheDocument();
    expect(screen.getByText('Siguiente')).toBeInTheDocument();
  });

  test('calls handleClose when close button is clicked', () => {
    render(<SurveyModal {...mockProps} />);
    fireEvent.click(screen.getByLabelText('close'));
    expect(mockProps.handleClose).toHaveBeenCalled();
  });

  test('calls handleSelect when an icon is clicked', () => {
    render(<SurveyModal {...mockProps} />);
    const icons = screen.getAllByTestId('icon-button');
    fireEvent.click(icons[0]);
    expect(mockProps.handleSelect).toHaveBeenCalledWith(1);
  });

  test('renders text input when nextScreen is true', () => {
    render(<SurveyModal {...mockProps} nextScreen={true} />);
    expect(screen.getByLabelText('Mensaje')).toBeInTheDocument();
  });

  test('calls onNext when Siguiente button is clicked', () => {
    render(<SurveyModal {...mockProps} />);
    fireEvent.click(screen.getByText('Siguiente'));
    expect(mockProps.onNext).toHaveBeenCalled();
  });

  test('renders thank you message when finish is true', () => {
    render(<SurveyModal {...mockProps} finish={true} />);
    expect(screen.getByText('¡Gracias por tu respuesta!')).toBeInTheDocument();
  });
});
