import React from 'react';
import Dialog from './index';
import Buttons from '../Button';
import { ComponentMeta, ComponentStory } from '@storybook/react';

export default {
  title: 'Dialog',
  component: Dialog,
} as ComponentMeta<typeof Dialog>;

const Template: ComponentStory<typeof Dialog> = (args) => <Dialog {...args} />;

const props = {
  header: 'Dialog title',
  body: 'content',
  actions: [<Buttons children="Ok" />, <Buttons children="Cancel" />],
  open: true,
};

export const ExtraSmall = Template.bind({});
ExtraSmall.args = {
  ...props,
  size: 'xs',
};

export const Small = Template.bind({});
Small.args = {
  ...props,
  size: 'small',
};

export const Medium = Template.bind({});
Medium.args = {
  ...props,
  size: 'medium',
};

export const Large = Template.bind({});
Large.args = {
  ...props,
  size: 'large',
};
