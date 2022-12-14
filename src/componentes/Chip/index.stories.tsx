import React from 'react';
import Chip from '.';
import FaceIcon from '@mui/icons-material/Face';
import { ComponentMeta, ComponentStory } from '@storybook/react';

export default {
  title: 'Chip',
  component: Chip,
} as ComponentMeta<typeof Chip>;

const Template: ComponentStory<typeof Chip> = (args) => <Chip {...args} />;

export const VariantPrimaryOutlined = Template.bind({});
VariantPrimaryOutlined.args = {
  variant: 'outlined',
  color: 'primary',
  label: 'Chip',
};

export const IconVariant = Template.bind({});
IconVariant.args = {
  variant: 'outlined',
  color: 'default',
  label: 'Chip',
  icon: <FaceIcon />,
};

export const ClickVariant = Template.bind({});
ClickVariant.args = {
  variant: 'outlined',
  color: 'default',
  label: 'Chip',
  clickable: true,
};

export const DeleteableVariant = Template.bind({});
DeleteableVariant.args = {
  variant: 'outlined',
  color: 'default',
  label: 'Chip',
  onDelete: () => {
    alert('delete!');
  },
};
