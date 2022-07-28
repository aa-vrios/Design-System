import React from 'react';
import IconLabelButtons from './index';
import FacebookIcon from '@mui/icons-material/Facebook';

export default {
  title: 'IconButton',
  component: IconLabelButtons,
};

const Template = (args) => <IconLabelButtons {...args} />;

export const variantContained = Template.bind({});
variantContained.args = {
  color: 'primary',
  children: 'Ingresar',
  variant: 'contained',
  startIcon: <FacebookIcon />,
};

export const variantOutlined = Template.bind({});
variantOutlined.args = {
  color: 'primary',
  children: 'Ingresar',
  variant: 'outlined',
  startIcon: <FacebookIcon />,
};

export const variantOutlinedDisabled = Template.bind({});
variantOutlinedDisabled.args = {
  color: 'primary',
  children: 'Ingresar',
  variant: 'outlined',
  disabled: true,
  startIcon: <FacebookIcon />,
};

export const variantContainedDisabled = Template.bind({});
variantContainedDisabled.args = {
  color: 'primary',
  children: 'Ingresar',
  variant: 'contained',
  disabled: true,
  startIcon: <FacebookIcon />,
};
