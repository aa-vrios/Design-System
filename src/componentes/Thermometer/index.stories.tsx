import { ComponentMeta, ComponentStory } from '@storybook/react';
import React from 'react';
import Thermometer from './index';

export default {
  title: 'Thermometer',
  component: Thermometer,
} as ComponentMeta<typeof Thermometer>;

const Template: ComponentStory<typeof Thermometer> = (args) => (
  <Thermometer {...args} />
);

export const ThermometerTemplate = Template.bind({});
ThermometerTemplate.args = {
  number: 1,
};
