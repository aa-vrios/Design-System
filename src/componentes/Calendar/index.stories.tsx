import { DateRange } from '@mui/x-date-pickers-pro';
import { ComponentMeta, ComponentStory } from '@storybook/react';
import { action } from '@storybook/addon-actions';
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

const mockDemandDays = [
  { date: '2025-01-01', status: 'high_demand' },
  { date: '2025-01-02', status: 'high_demand' },
  { date: '2025-01-03', status: 'high_demand' },
  { date: '2025-01-04', status: 'high_demand' },
  { date: '2025-01-05', status: 'high_demand' },
  { date: '2025-01-06', status: 'high_demand' },
  { date: '2025-01-07', status: 'high_demand' },
  { date: '2025-01-08', status: 'high_demand' },
  { date: '2025-01-09', status: 'high_demand' },
  { date: '2025-01-10', status: 'high_demand' },
  { date: '2025-01-11', status: 'medium_demand' },
  { date: '2025-01-12', status: 'medium_demand' },
  { date: '2025-01-13', status: 'medium_demand' },
  { date: '2025-01-14', status: 'medium_demand' },
  { date: '2025-01-15', status: 'low_demand' },
  { date: '2025-01-16', status: 'low_demand' },
  { date: '2025-01-17', status: 'low_demand' },
  { date: '2025-01-18', status: 'low_demand' },
  { date: '2025-01-19', status: 'low_demand' },
  { date: '2025-01-20', status: 'low_demand' },
  { date: '2025-01-21', status: 'low_demand' },
  { date: '2025-01-22', status: 'low_demand' },
  { date: '2025-01-23', status: 'low_demand' },
  { date: '2025-01-24', status: 'low_demand' },
  { date: '2025-01-25', status: 'low_demand' },
  { date: '2025-01-26', status: 'low_demand' },
  { date: '2025-01-27', status: 'low_demand' },
  { date: '2025-01-28', status: 'low_demand' },
  { date: '2025-01-29', status: 'low_demand' },
  { date: '2025-01-30', status: 'low_demand' },
  { date: '2025-01-31', status: 'low_demand' },
];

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

export const CalendarWithDemandDays = Template.bind({});
CalendarWithDemandDays.args = {
  startDate: null,
  endDate: null,
  demandDays: mockDemandDays,
  onMonthChange: action('onMonthChange'),
};
