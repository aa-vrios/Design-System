import { ComponentMeta, ComponentStory } from '@storybook/react';
import React from 'react';
import Pagination from './index';

export default {
  title: 'Pagination',
  component: Pagination,
} as ComponentMeta<typeof Pagination>;

const Template: ComponentStory<typeof Pagination> = (args) => (
  <Pagination {...args} />
);

export const Default = Template.bind({});
Default.args = {
  count: 10,
};
export const PrimaryColorVariant = Template.bind({});
PrimaryColorVariant.args = {
  count: 10,
  color: 'primary',
};
export const SecondaryColorVariant = Template.bind({});
SecondaryColorVariant.args = {
  count: 10,
  color: 'secondary',
};
export const DisableVariant = Template.bind({});
DisableVariant.args = {
  count: 10,
  disabled: true,
};
