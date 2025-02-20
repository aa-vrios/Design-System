import React from 'react';
import { render, screen } from '@testing-library/react';
import Countdown from '../componentes/Countdown';
import '@testing-library/jest-dom';
import useCountdown from '../componentes/Countdown/hooks/useCountdown';

jest.mock('../componentes/Countdown/hooks/useCountdown');

describe('Countdown', () => {
  it('should renders default text and limit time', () => {
    (useCountdown as jest.Mock).mockReturnValue('1 hr 10 min 5 seg');

    render(<Countdown limitTime="2025-02-20 08:30:00" />);

    expect(screen.getByText(/Tiempo restante:/i)).toBeInTheDocument();
    expect(screen.getByText(/1 hr 10 min 5 seg/i)).toBeInTheDocument();
  });

  it('should renders a custom text', () => {
    (useCountdown as jest.Mock).mockReturnValue('30 min 0 seg');

    render(<Countdown limitTime="2025-02-20 08:30:00" text="Queda:" />);

    expect(screen.getByText(/Queda:/i)).toBeInTheDocument();
    expect(screen.getByText(/30 min 0 seg/i)).toBeInTheDocument();
  });

  it('should renders a custom icon', () => {
    (useCountdown as jest.Mock).mockReturnValue('15 min 0 seg');

    const customIcon = <span data-testid="custom-icon">🔥</span>;

    render(<Countdown limitTime="2025-02-20 08:30:00" icon={customIcon} />);

    expect(screen.getByTestId('custom-icon')).toBeInTheDocument();
  });
});
