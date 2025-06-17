import { ComponentMeta, ComponentStory } from '@storybook/react';
import { action } from '@storybook/addon-actions';
import React from 'react';
import Calendar from '.';
import { DateRange } from 'react-day-picker';

export default {
  title: 'Calendar',
  component: Calendar,
} as ComponentMeta<typeof Calendar>;

const Template: ComponentStory<typeof Calendar> = (args) => {
  const [dateRange, setDateRange] = React.useState<{ from?: Date; to?: Date }>({
    from: args.startDate ?? undefined,
    to: args.endDate ?? undefined,
  });

  const handleChange = (range: DateRange) => {
    setDateRange(range);
  };

  return (
    <Calendar
      {...args}
      startDate={dateRange.from ?? null}
      endDate={dateRange.to ?? null}
      onChange={handleChange}
      handleClose={action('handleClose')}
    />
  );
};

const mockDemandDays = [
  { date: '2025-06-01', status: 'high_demand' },
  { date: '2025-06-02', status: 'high_demand' },
  { date: '2025-06-03', status: 'high_demand' },
  { date: '2025-06-04', status: 'high_demand' },
  { date: '2025-06-06', status: 'high_demand' },
  { date: '2025-06-06', status: 'high_demand' },
  { date: '2025-06-07', status: 'high_demand' },
  { date: '2025-06-08', status: 'high_demand' },
  { date: '2025-06-09', status: 'high_demand' },
  { date: '2025-06-10', status: 'high_demand' },
  { date: '2025-06-11', status: 'medium_demand' },
  { date: '2025-06-12', status: 'medium_demand' },
  { date: '2025-06-13', status: 'medium_demand' },
  { date: '2025-06-14', status: 'medium_demand' },
  { date: '2025-06-15', status: 'low_demand' },
  { date: '2025-06-16', status: 'low_demand' },
  { date: '2025-06-17', status: 'low_demand' },
  { date: '2025-06-18', status: 'low_demand' },
  { date: '2025-06-19', status: 'low_demand' },
  { date: '2025-06-20', status: 'low_demand' },
  { date: '2025-06-21', status: 'low_demand' },
  { date: '2025-06-22', status: 'low_demand' },
  { date: '2025-06-23', status: 'low_demand' },
  { date: '2025-06-24', status: 'low_demand' },
  { date: '2025-06-25', status: 'low_demand' },
  { date: '2025-06-26', status: 'low_demand' },
  { date: '2025-06-27', status: 'low_demand' },
  { date: '2025-06-28', status: 'low_demand' },
  { date: '2025-06-29', status: 'low_demand' },
  { date: '2025-06-30', status: 'low_demand' },
  { date: '2025-06-31', status: 'low_demand' },
];

export const StandardCalendar = Template.bind({});
StandardCalendar.args = {
  actions: ['clear', 'disabled', 'accept'],
  startDate: null,
  endDate: null,
};

export const CalendarNextDaysDisabled = Template.bind({});
CalendarNextDaysDisabled.args = {
  disableFollowingDays: 2,
  startDate: null,
  endDate: null,
};

export const CalendarWithSelectedDates = Template.bind({});
CalendarWithSelectedDates.args = {
  actions: ['clear', 'accept'],
  startDate: new Date('2025-06-25'),
  endDate: new Date('2025-06-30'),
};

export const CalendarWithoutButtons = Template.bind({});
CalendarWithoutButtons.args = {
  actions: [],
  startDate: new Date('2022-09-30'),
  endDate: new Date('2022-10-30'),
};

export const CalendarWithBlockedDays = Template.bind({});
CalendarWithBlockedDays.args = {
  actions: ['clear', 'accept'],
  startDate: new Date('2025-06-13'),
  endDate: new Date('2025-06-28'),
  blockedDays: [
    '2025-06-08',
    '2025-06-09',
    '2025-06-10',
    '2025-06-11',
    '2025-06-12',
    '2025-06-30',
  ],
};

export const CalendarWithDemandDays = Template.bind({});
CalendarWithDemandDays.args = {
  startDate: null,
  endDate: null,
  demandDays: mockDemandDays,
  onMonthChange: action('onMonthChange'),
};
