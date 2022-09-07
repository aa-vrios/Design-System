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
