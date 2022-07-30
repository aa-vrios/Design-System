/* eslint-disable no-undef */
import { ComponentMeta, ComponentStory } from '@storybook/react';
import React from 'react';

import Modal from './index';

export default {
  title: 'Modal',
  component: Modal,
} as ComponentMeta<typeof Modal>;

const Template: ComponentStory<typeof Modal> = (args) => <Modal {...args} />;

export const Alert = Template.bind({});
Alert.args = {
  open: true,
  texto: 'Ejemplo de modal de alerta',
  onAceptar: () => {
    alert('aceptar!');
  },
  onClose: () => {
    alert('cerrar!');
  },
};

export const Confirm = Template.bind({});
Confirm.args = {
  open: true,
  texto: 'Ejemplo de modal confirm',
  botonAceptarTexto: 'Texto Custom Aceptar',
  botonCancelarTexto: 'Texto Custom Cancelar',
  invertirDestacado: true,
  onCancelar: () => {
    alert('cancelar!');
  },
  onAceptar: () => {
    alert('aceptar!');
  },
  onClose: () => {
    alert('cerrar!');
  },
};
