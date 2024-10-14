import React from 'react';
import CyberMondayBanner from '../componentes/CyberMondayBanner';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';

describe('CyberMondayBanner Component', () => {
  const mockClose = jest.fn();

  const defaultProps = {
    mode: 'default' as const,
    title: '¡Sé parte del evento del año!',
    subtitle: 'Más de 2 millones de personas estarán buscando alojamiento',
    date: new Date('2024-11-01'),
    subtitleCta: '¡Activá tu descuento y asegurá tu lugar!',
    cta: 'Quiero participar',
    handleClose: mockClose,
    handleCta: mockClose,
  };

  const renderComponent = (customProps = {}) => {
    const props = { ...defaultProps, ...customProps };
    return render(<CyberMondayBanner {...props} />);
  };

  beforeEach(() => {
    mockClose.mockClear();
  });

  test('Displays the banner correctly with "default" mode', () => {
    renderComponent();

    const title = screen.getByText(defaultProps.title);
    const subtitle = screen.getByText(defaultProps.subtitle);
    const ctaButton = screen.getByText(defaultProps.cta);

    expect(title).toBeInTheDocument();
    expect(subtitle).toBeInTheDocument();
    expect(ctaButton).toBeInTheDocument();

    const countdownDays = screen.getByText('Días');
    expect(countdownDays).toBeInTheDocument();
  });

  test('Displays the banner correctly with "urgent" mode', () => {
    renderComponent({
      mode: 'urgent',
      title: '¡Última oportunidad para participar!',
      subtitle: '¡No te quedes fuera del CyberMonday!',
      cta: 'Participar ahora',
    });

    const title = screen.getByText('¡Última oportunidad para participar!');
    const subtitle = screen.getByText('¡No te quedes fuera del CyberMonday!');
    const ctaButton = screen.getByText('Participar ahora');

    expect(title).toBeInTheDocument();
    expect(subtitle).toBeInTheDocument();
    expect(ctaButton).toBeInTheDocument();

    const countdownHours = screen.getByText('Hs');
    expect(countdownHours).toBeInTheDocument();
  });

  test('Calls the close function when the close button is clicked', () => {
    renderComponent();
    const closeButton = screen.getByTestId('close-button');
    fireEvent.click(closeButton);
    expect(mockClose).toHaveBeenCalledTimes(1);
  });
});
