import React from 'react';
import Chips from './index';
import FaceIcon from '@mui/icons-material/Face';

export default {
  title: 'Chips',
  component: Chips,
};

const Template = (args) => <Chips {...args} />;

export const variantPrimaryOutlined = Template.bind({});
variantPrimaryOutlined.args = {
  variant: 'outlined',
  color: 'primary',
  label: 'Chip',
};

export const iconVariant = Template.bind({});
iconVariant.args = {
  variant: 'outlined',
  color: 'default',
  label: 'Chip',
  icon: <FaceIcon />,
};

export const clickVariant = Template.bind({});
clickVariant.args = {
  variant: 'outlined',
  color: 'default',
  label: 'Chip',
  clickable: true,
};

export const deleteableVariant = Template.bind({});
deleteableVariant.args = {
  variant: 'outlined',
  color: 'default',
  label: 'Chip',
  onDelete: null,
};
