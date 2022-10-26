import { DateRange } from '@mui/x-date-pickers-pro';
import { ComponentMeta, ComponentStory } from '@storybook/react';
import dayjs, { Dayjs } from 'dayjs';
import React from 'react';
import Calendar from './index';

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
  const [isOpen, setOpen] = React.useState(true);
  console.log(isOpen);
  return (
    <Calendar
      {...args}
      startDate={dateRange[0]}
      endDate={dateRange[1]}
      onChange={setDateRange}
      handleClose={setOpen}
      actions={['cancel', 'accept']}
    />
  );
};

export const StandardCalendar = Template.bind({});
StandardCalendar.args = {
  actions: ['clear', 'accept'],
  startDate: null,
  endDate: null,
};

export const CalendarWithSelectedDates = Template.bind({});
CalendarWithSelectedDates.args = {
  actions: ['clear', 'accept'],
  startDate: dayjs('2022-09-25'),
  endDate: dayjs('2022-09-30'),
};

export const CalendarWithoutButtons = Template.bind({});
CalendarWithoutButtons.args = {
  startDate: null,
  endDate: null,
};

export const CalendarWithBlockedDays = Template.bind({});
CalendarWithBlockedDays.args = {
  actions: ['clear', 'accept'],
  startDate: null,
  endDate: null,
  blockedDays: [
    '2022-10-08',
    '2022-10-09',
    '2022-10-10',
    '2022-10-11',
    '2022-10-12',
    '2022-10-30',
  ],
};
