import { DateRange } from '@mui/x-date-pickers-pro';
import { ComponentMeta, ComponentStory } from '@storybook/react';
import dayjs, { Dayjs } from 'dayjs';
import React from 'react';
import Calendar from '.';

export default {
  title: 'Calendar',
  component: Calendar,
} as ComponentMeta<typeof Calendar>;

const Template: ComponentStory<typeof Calendar> = ({
  startDate,
  endDate,
  ...args
}) => {
  const [dateRange, setDateRange] = React.useState<DateRange<Dayjs>>([
    startDate ? dayjs(startDate) : null,
    endDate ? dayjs(endDate) : null,
  ]);

  return (
    <Calendar
      {...args}
      startDate={dateRange[0]}
      endDate={dateRange[1]}
      onChange={setDateRange}
      handleClose={console.log}
    />
  );
};

export const StandardCalendar = Template.bind({});
StandardCalendar.args = {
  actions: ['clear', 'disabled', 'accept'],
  startDate: null,
  endDate: null,
};

export const CalendarWithSelectedDates = Template.bind({});
CalendarWithSelectedDates.args = {
  actions: ['clear', 'accept'],
  startDate: dayjs('2022-09-25'),
  endDate: dayjs('2022-09-30'),
  dateRange: [dayjs('2022-09-25'), dayjs('2022-09-30')],
};

export const CalendarWithoutButtons = Template.bind({});
CalendarWithoutButtons.args = {
  startDate: dayjs('2022-09-30'),
  endDate: dayjs('2022-10-30'),
};

export const CalendarWithBlockedDays = Template.bind({});
CalendarWithBlockedDays.args = {
  actions: ['clear', 'accept'],
  startDate: dayjs('2022-12-13'),
  endDate: dayjs('2022-12-28'),
  blockedDays: [
    '2022-12-08',
    '2022-12-09',
    '2022-12-10',
    '2022-12-11',
    '2022-12-12',
    '2022-12-30',
  ],
};
