import { ComponentMeta, ComponentStory } from '@storybook/react';
import React from 'react';
import SelectPeople from './index';

export default {
  title: 'SelectPeople',
  component: SelectPeople,
} as ComponentMeta<typeof SelectPeople>;

const Template: ComponentStory<typeof Selectpeople> = (args) => (
  <SelectPeople {...args} />
);

export const VariantMobile = Template.bind({});
VariantMobile.args = {};
