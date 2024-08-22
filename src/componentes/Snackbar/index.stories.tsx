import { ComponentMeta, ComponentStory } from '@storybook/react';
import React from 'react';
import Snackbar from '.';

export default {
  title: 'Snackbar',
  component: Snackbar,
  argTypes: {
    severity: {
      control: {
        type: 'select',
        options: ['success', 'error'],
      },
    },
    position: {
      control: {
        type: 'select',
        options: ['left', 'center', 'right'],
      },
    },
  },
} as ComponentMeta<typeof Snackbar>;

const Template: ComponentStory<typeof Snackbar> = (args) => (
  <Snackbar {...args} />
);

export const SuccessSnackbar = Template.bind({});
SuccessSnackbar.args = {
  open: true,
  onClose: () => {
    console.log('Snackbar cerrado');
  },
  message: 'Reserva editada',
  severity: 'success',
  position: 'left',
};

export const ErrorSnackbar = Template.bind({});
ErrorSnackbar.args = {
  open: true,
  onClose: () => {
    console.log('Snackbar cerrado');
  },
  message: 'El cambio entra en conflicto con un bloqueo',
  severity: 'error',
  position: 'left',
};
