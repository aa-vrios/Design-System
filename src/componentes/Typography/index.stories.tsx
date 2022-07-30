import { ComponentMeta, ComponentStory } from '@storybook/react';
import React from 'react';
import Typography from './index';

export default {
  title: 'Typography',
  component: Typography,
} as ComponentMeta<typeof Typography>;

const Template: ComponentStory<typeof Typography> = (args) => (
  <Typography {...args} />
);

export const Default = Template.bind({});
Default.args = {
  children: 'This is a text',
  align: 'center',
  variant: 'body1',
};

export const VariantH1 = Template.bind({});
VariantH1.args = {
  children: 'This is a text',
  variant: 'h1',
};

export const AlignLeft = Template.bind({});
AlignLeft.args = {
  children: 'This is a text',
  align: 'left',
  variant: 'body1',
};
