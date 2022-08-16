import { ComponentMeta, ComponentStory } from '@storybook/react';
import React from 'react';
import Progress from './index';

export default {
  title: 'Progress',
  component: Progress,
} as ComponentMeta<typeof Progress>;

const Template: ComponentStory<typeof Progress> = (args) => (
  <Progress {...args} />
);

export const CircularProgress = Template.bind({});
CircularProgress.args = {
  shape: 'circular',
  variant: 'determinate',
  value: 50,
};

export const LinearProgress = Template.bind({});
LinearProgress.args = {
  shape: 'linear',
  variant: 'determinate',
  value: 50,
};

export const CircularProgressLoading = Template.bind({});
CircularProgressLoading.args = {
  shape: 'circular',
  variant: 'indeterminate',
};

export const LinearProgressLoading = Template.bind({});
LinearProgressLoading.args = {
  shape: 'linear',
  variant: 'indeterminate',
};
