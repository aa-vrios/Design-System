import React from 'react';
import { ComponentMeta, ComponentStory } from '@storybook/react';
import Dialog from './index';
import { Button } from '@mui/material';

export default {
  title: 'Dialog',
  component: Dialog,
} as ComponentMeta<typeof Dialog>;

const Template: ComponentStory<typeof Dialog> = (args) => <Dialog {...args} />;

const handleClose = () => alert('Dialog cerrado');

const props = {
  title: 'Modal title',
  children: 'Lorem ipsum.',
  onClose: handleClose,
  open: true,
};

export const StandardDialog = Template.bind({});
StandardDialog.args = {
  ...props,
  actions: [
    <Button key="clear" onClick={handleClose}>
      Candelar
    </Button>,
    <Button key="accept" variant="contained" onClick={handleClose}>
      Aceptar
    </Button>,
  ],
  title: 'Título del Diálogo',
  open: true,
  onClose: handleClose,
};

export const SmallDialog = Template.bind({});
SmallDialog.args = {
  ...props,
  size: 'small',
};

export const LargeDialog = Template.bind({});
LargeDialog.args = {
  ...props,
  size: 'large',
};

export const MobileDialog = Template.bind({});
MobileDialog.args = {
  ...props,
  size: 'mobile',
};

export const LoaindgDialog = Template.bind({});
LoaindgDialog.args = {
  ...props,
  size: 'medium',
  loading: true,
};
