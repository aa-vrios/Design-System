import { ComponentMeta, ComponentStory } from '@storybook/react';
import React from 'react';
import Calendar from './index';

export default {
  title: 'Calendar',
  component: Calendar,
} as ComponentMeta<typeof Calendar>;

const Template: ComponentStory<typeof Calendar> = (args) => (
  <Calendar {...args} />
);

export const StandardCalendar = Template.bind({});
StandardCalendar.args = {
  actions: ['clear', 'accept'],
  startDate: null,
  endDate: null,
};

export const CalendarWithSelectedDates = Template.bind({});
CalendarWithSelectedDates.args = {
  actions: ['clear', 'accept'],
  startDate: '2022-09-25',
  endDate: '2022-09-30',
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
