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
export const PrimaryColorVariantSmall = Template.bind({});
PrimaryColorVariantSmall.args = {
  count: 10,
  color: 'primary',
  size: 'small',
};
export const PrimaryColorVariantLarge = Template.bind({});
PrimaryColorVariantLarge.args = {
  count: 10,
  color: 'primary',
  size: 'large',
};
export const SecondaryColorVariant = Template.bind({});
SecondaryColorVariant.args = {
  count: 10,
  color: 'secondary',
};
export const SecondaryColorVariantSmall = Template.bind({});
SecondaryColorVariantSmall.args = {
  count: 10,
  color: 'secondary',
  size: 'small',
};
export const SecondaryColorVariantLarge = Template.bind({});
SecondaryColorVariantLarge.args = {
  count: 10,
  color: 'secondary',
  size: 'large',
};
export const DisableVariant = Template.bind({});
DisableVariant.args = {
  count: 10,
  disabled: true,
};
export const DisableVariantSmall = Template.bind({});
DisableVariantSmall.args = {
  count: 10,
  disabled: true,
  size: 'small',
};
export const DisableVariantLarge = Template.bind({});
DisableVariantLarge.args = {
  count: 10,
  disabled: true,
  size: 'large',
};
