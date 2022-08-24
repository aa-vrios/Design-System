import { ComponentMeta, ComponentStory } from '@storybook/react';
import React from 'react';
import Icon from './index';

export default {
  title: 'Icon',
  component: Icon,
} as ComponentMeta<typeof Icon>;

const Template: ComponentStory<typeof Icon> = (args) => <Icon {...args} />;

export const Crown = Template.bind({});
Crown.args = {
  color: 'primary',
  size: 'default',
  name: 'Crown',
};

export const FireDepartment = Template.bind({});
FireDepartment.args = {
  color: 'red',
  size: 'default',
  name: 'FireDepartment',
};

export const Tiktok = Template.bind({});
Tiktok.args = {
  color: '#4C6210',
  name: 'TikTok',
  size: 'default',
};

export const AirCondition = Template.bind({});
AirCondition.args = {
  color: '#4C6210',
  name: 'AirCondition',
  size: 'default',
};
