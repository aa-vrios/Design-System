import React from 'react';
import Calendar from '../componentes/Calendar';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';

const defaultProps = {
  actions: ['clear', 'accept'],
  startDate: null,
  endDate: null,
};

describe('Calendar tests', () => {
  test('it should render the Calendar component', () => {
    const { container } = render(
      <Calendar
        actions={defaultProps.actions}
        startDate={defaultProps.startDate}
        endDate={defaultProps.endDate}
      />,
    );
    const element = container.querySelector('.MuiPickerStaticWrapper-root');
    expect(element).toBeInTheDocument();
  });
});
