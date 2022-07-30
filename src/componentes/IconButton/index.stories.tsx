import React from 'react';
import IconLabelButtons from './index';
import FacebookIcon from '@mui/icons-material/Facebook';
import { ComponentMeta, ComponentStory } from '@storybook/react';

export default {
  title: 'IconButton',
  component: IconLabelButtons,
} as ComponentMeta<typeof IconLabelButtons>;

const Template: ComponentStory<typeof IconLabelButtons> = (args) => (
  <IconLabelButtons {...args} />
);

export const VariantContained = Template.bind({});
VariantContained.args = {
  color: 'primary',
  children: 'Ingresar',
  variant: 'contained',
  startIcon: <FacebookIcon />,
};

export const VariantOutlined = Template.bind({});
VariantOutlined.args = {
  color: 'primary',
  children: 'Ingresar',
  variant: 'outlined',
  startIcon: <FacebookIcon />,
};

export const VariantOutlinedDisabled = Template.bind({});
VariantOutlinedDisabled.args = {
  color: 'primary',
  children: 'Ingresar',
  variant: 'outlined',
  disabled: true,
  startIcon: <FacebookIcon />,
};

export const VariantContainedDisabled = Template.bind({});
VariantContainedDisabled.args = {
  color: 'primary',
  children: 'Ingresar',
  variant: 'contained',
  disabled: true,
  startIcon: <FacebookIcon />,
};
