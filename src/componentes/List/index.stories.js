import React from 'react';
import Lists from './index';
import DeleteIcon from '@mui/icons-material/Delete';

export default {
  title: 'List',
  component: Lists,
};

const Template = (args) => <Lists {...args} />;

export const variantPrimary = Template.bind({});
variantPrimary.args = {
  listItemText: { primary: 'primary' },
};

export const variantPrimaryAndSecondary = Template.bind({});
variantPrimaryAndSecondary.args = {
  listItemText: { primary: 'primary', secondary: 'dsfds' },
};

export const variantAvatar = Template.bind({});
variantAvatar.args = {
  iconAvatar: { children: 'MO' },
  listItemText: { primary: 'primary', secondary: 'dsfds' },
};

export const variantSecondaryAction = Template.bind({});
variantSecondaryAction.args = {
  listItemText: { primary: 'primary', secondary: 'dsfds' },
  secondaryIcon: { children: <DeleteIcon />, edge: 'end' },
};

export const variantAvatarAndSecondaryAction = Template.bind({});
variantAvatarAndSecondaryAction.args = {
  iconAvatar: { children: 'MO' },
  listItemText: { primary: 'primary', secondary: 'dsfds' },
  secondaryIcon: { children: <DeleteIcon />, edge: 'end' },
};
