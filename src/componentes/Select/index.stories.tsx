import React from 'react';

import Select from './index';
import { selectTipo } from '../../utils/getSelectOptions';
import { ComponentMeta, ComponentStory } from '@storybook/react';

export default {
  title: 'Select',
  component: Select,
} as ComponentMeta<typeof Select>;

const Template: ComponentStory<typeof Select> = (args) => <Select {...args} />;

export const Standard = Template.bind({});
Standard.args = {
  name: 'tipo',
  variant: 'standard',
  value: '',
  placeholder: 'Tipo de alojamiento',
  onChange: console.log,
  nameOfTheKeyWithTheValue: 'label',
  nameOfTheKeyWithTheLabel: 'label',
  data: selectTipo,
};

export const FilledConError = Template.bind({});
FilledConError.args = {
  name: 'tipo',
  variant: 'filled',
  value: '',
  placeholder: 'Tipo de alojamiento',
  onChange: console.log,
  nameOfTheKeyWithTheValue: 'label',
  nameOfTheKeyWithTheLabel: 'label',
  data: selectTipo,
  error: true,
};

export const OutlinedConHelperText = Template.bind({});
OutlinedConHelperText.args = {
  name: 'tipo',
  variant: 'outlined',
  value: '',
  placeholder: 'Tipo de alojamiento',
  onChange: console.log,
  nameOfTheKeyWithTheValue: 'label',
  nameOfTheKeyWithTheLabel: 'label',
  data: selectTipo,
  helperText: 'Este es el helper text',
};
