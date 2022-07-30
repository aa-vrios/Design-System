import React from 'react';
import Chips from './index';
import FaceIcon from '@mui/icons-material/Face';
import { ComponentMeta, ComponentStory } from '@storybook/react';

export default {
  title: 'Chips',
  component: Chips,
} as ComponentMeta<typeof Chips>;

const Template: ComponentStory<typeof Chips> = (args) => <Chips {...args} />;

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
