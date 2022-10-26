import React from 'react';
import Calendar from '../componentes/Calendar';
import { render } from '@testing-library/react';
import '@testing-library/jest-dom';
import dayjs from 'dayjs';

const startDate = dayjs('22/10/09');
const endDate = dayjs('22/11/09');
describe('Calendar tests', () => {
  test('it should render the Calendar component', () => {
    const { container } = render(
      <Calendar
        actions={['clear', 'accept']}
        onChange={console.log}
        startDate={startDate}
        endDate={endDate}
        handleClose={console.log}
      />,
    );
    const element = container.querySelector('.MuiPickerStaticWrapper-root');
    expect(element).toBeInTheDocument();
  });
});
