import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import FeedbackAd from '../componentes/FeedbackAd';
import useFeedbackAd from '../componentes/FeedbackAd/hook/useFeedbackAd';
import { IUser, IUserSurveyData } from '../componentes/FeedbackAd/types';

jest.mock('../componentes/FeedbackAd/hook/useFeedbackAd', () => ({
  __esModule: true,
  default: jest.fn(() => ({
    visible: true,
    selected: 0,
    onError: false,
    nextScreen: false,
    messageValue: '',
    finish: false,
    handleSelect: jest.fn(),
    onNext: jest.fn(),
    handleFinish: jest.fn(),
    handleChange: jest.fn(),
    handleClose: jest.fn(),
    isSubmitting: false,
  })),
}));

describe('FeedbackAd', () => {
  const mockUser: IUser = {
    id: 'GA1.1.286405047.17344525680',
    email: 'pablo@gmail.com',
    type: 'partner',
  };
  const mockUserSurveyData: IUserSurveyData = {
    urlSurvey: '/api/survey',
    type: 'new_property',
    user: mockUser,
    version: 'V.19 V4',
    listing_id: 'ls22',
    listing_type: 'SIC',
  };
  const mockUpdateFeedback = jest.fn();

  const defaultProps = {
    reference: 'test-reference',
    copy: '¿Qué te pareció?',
    cta: 'Enviar',
    ctaBg: '#00ACC1',
    userSurveyData: mockUserSurveyData,
    updateFeedback: mockUpdateFeedback,
  };

  const renderComponent = (customProps = {}) => {
    const props = { ...defaultProps, ...customProps };
    return render(<FeedbackAd {...props} />);
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('renders FeedbackAd correctly when visible', () => {
    renderComponent();

    expect(screen.getByText('¿Qué te pareció?')).toBeInTheDocument();
    expect(screen.getByText('Enviar')).toBeInTheDocument();
  });

  test('calls handleSelect when an icon is clicked', () => {
    const handleSelectMock = jest.fn();

    (useFeedbackAd as jest.Mock).mockImplementation(() => ({
      visible: true,
      selected: 0,
      handleSelect: handleSelectMock,
      onError: false,
      nextScreen: false,
      finish: false,
      messageValue: '',
      handleChange: jest.fn(),
      onNext: jest.fn(),
      handleClose: jest.fn(),
      isSubmitting: false,
    }));

    renderComponent();

    const icon = screen.getByTestId('select-icon-1');
    fireEvent.click(icon);
    expect(handleSelectMock).toHaveBeenCalled();
  });

  test('calls handleClose when the close button is clicked', () => {
    const handleCloseMock = jest.fn();

    (useFeedbackAd as jest.Mock).mockImplementation(() => ({
      visible: true,
      selected: 0,
      handleClose: handleCloseMock,
      onError: false,
      nextScreen: false,
      finish: false,
      messageValue: '',
      handleSelect: jest.fn(),
      handleChange: jest.fn(),
      onNext: jest.fn(),
      isSubmitting: false,
    }));

    renderComponent();

    const closeButton = screen.getByTestId('close-button');
    fireEvent.click(closeButton);
    expect(handleCloseMock).toHaveBeenCalled();
  });

  test('calls onNext when the next button is clicked', () => {
    const onNextMock = jest.fn();

    (useFeedbackAd as jest.Mock).mockImplementation(() => ({
      visible: true,
      selected: 0,
      handleClose: jest.fn(),
      nextScreen: false,
      finish: false,
      messageValue: '',
      handleSelect: jest.fn(),
      handleChange: jest.fn(),
      onNext: onNextMock,
      isSubmitting: false,
    }));

    renderComponent();

    const nextButton = screen.getByTestId('next-button');
    fireEvent.click(nextButton);
    expect(onNextMock).toHaveBeenCalled();
  });
});
