import { ComponentMeta, ComponentStory } from '@storybook/react';
import React from 'react';
import InputCodigoVerificacion from '.';

export default {
  title: 'InputCodigoVerificacion',
  component: InputCodigoVerificacion,
} as ComponentMeta<typeof InputCodigoVerificacion>;

const Template: ComponentStory<typeof InputCodigoVerificacion> = (args) => (
  <InputCodigoVerificacion {...args} />
);

const dummyOnChange = () => {
  return 'change!';
};

export const ValueVacio = Template.bind({});
ValueVacio.args = {
  value: '',
  length: 6,
  onChange: dummyOnChange,
};

export const ValueCargado = Template.bind({});
ValueCargado.args = {
  value: '888888',
  length: 6,
  onChange: dummyOnChange,
};

export const ConError = Template.bind({});
ConError.args = {
  value: '888888',
  length: 6,
  onChange: dummyOnChange,
  error: true,
};

export const Disabled = Template.bind({});
Disabled.args = {
  value: '888888',
  length: 6,
  onChange: dummyOnChange,
  disabled: true,
};
