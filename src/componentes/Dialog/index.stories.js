import React from 'react';
import Dialog from './index';
import Buttons from '../Button';

export default {
  title: 'Dialog',
  component: Dialog,
};

const Template = (args) => <Dialog {...args} />;

const props = {
  header: 'Dialog title',
  body: 'content',
  actions: [<Buttons children="Ok" />, <Buttons children="Cancel" />],
  open: true,
};

export const extraSmall = Template.bind({});
extraSmall.args = {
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
