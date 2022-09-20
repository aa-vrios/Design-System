import { ComponentMeta, ComponentStory } from '@storybook/react';
import React from 'react';
import Divider from './index';

export default {
  title: 'Divider',
  component: Divider,
} as ComponentMeta<typeof Divider>;

const Template: ComponentStory<typeof Divider> = (args) => (
  <Divider {...args} />
);

export const DividerHorizontal = Template.bind({});
DividerHorizontal.args = {
  size: 'middle',
};

export const DividerVertical = Template.bind({});
DividerVertical.args = {
  orientation: 'vertical',
  size: 'middle',
};

export const DividerHorizontalWithChildren = Template.bind({});
DividerHorizontalWithChildren.args = {
  size: 'middle',
  children: 'o',
};

export const DividerHorizontalWithMargins = Template.bind({});
DividerHorizontalWithMargins.args = {
  size: 'middle',
  margin: '150px 10px 10px 80px',
};
