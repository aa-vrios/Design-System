import React from 'react';
import Calendar from '../componentes/Calendar';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';

describe('Calendar tests', () => {
  test('it should render the Calendar component', () => {
    const { container } = render(
      <Calendar
        actions={['clear', 'accept']}
        startDate={null}
        endDate={null}
      />,
    );
    const element = container.querySelector('.MuiPickerStaticWrapper-root');
    expect(element).toBeInTheDocument();
  });
});
