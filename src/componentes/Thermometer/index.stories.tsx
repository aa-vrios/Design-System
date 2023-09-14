import { ComponentMeta, ComponentStory, Meta, Story } from '@storybook/react';
import React from 'react';
import Thermometer from './index';

type ThermometerProps = React.ComponentProps<typeof Thermometer>;

export default {
  title: 'Thermometer',
  component: Thermometer,
} as Meta<ThermometerProps>;

const Template: Story<ThermometerProps> = (args) => <Thermometer {...args} />;

export const ThermometerDissabled = Template.bind({});
ThermometerDissabled.args = {
  number: 1,
  variant: 'dissabled',
};

export const Termometer = Template.bind({});
Termometer.args = {
  number: 1,
};
