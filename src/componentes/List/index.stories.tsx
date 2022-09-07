import React from 'react';
import Lists from './index';
import DeleteIcon from '@mui/icons-material/Delete';
import { ComponentMeta, ComponentStory } from '@storybook/react';

export default {
  title: 'List',
  component: Lists,
} as ComponentMeta<typeof Lists>;

const Template: ComponentStory<typeof Lists> = (args) => <Lists {...args} />;

export const VariantPrimary = Template.bind({});
VariantPrimary.args = {
  content: [
    { children: { children: 'primary' } },
    { children: { children: 'primary' } },
    { children: { children: 'primary' } },
    { children: { children: 'primary' } },
    { children: { children: 'primary' } },
  ],
};

export const VariantPrimaryAndSecondary = Template.bind({});
VariantPrimaryAndSecondary.args = {
  content: [
    {
      children: { primary: 'primary', secondary: 'dsfds' },
    },
    {
      children: { primary: 'primary', secondary: 'dsfds' },
    },

    {
      children: { primary: 'primary', secondary: 'dsfds' },
    },
  ],
};

export const VariantAvatar = Template.bind({});
VariantAvatar.args = {
  content: [
    {
      iconAvatar: { children: 'MO' },
      children: { primary: 'primary', secondary: 'dsfds' },
    },
    {
      iconAvatar: { children: 'MO' },
      children: { primary: 'primary', secondary: 'dsfds' },
    },
    {
      iconAvatar: { children: 'MO' },
      children: { primary: 'primary', secondary: 'dsfds' },
    },

    {
      iconAvatar: { children: 'MO' },
      children: { primary: 'primary', secondary: 'dsfds' },
    },
    {
      iconAvatar: { children: 'MO' },
      children: { primary: 'primary', secondary: 'dsfds' },
    },
    {
      iconAvatar: { children: 'MO' },
      children: { primary: 'primary', secondary: 'dsfds' },
    },
  ],
};

export const VariantSecondaryAction = Template.bind({});
VariantSecondaryAction.args = {
  content: [
    {
      children: { primary: 'primary', secondary: 'dsfds' },
      secondaryIcon: { children: <DeleteIcon />, edge: 'end' },
    },
  ],
};

export const VariantAvatarAndSecondaryAction = Template.bind({});
VariantAvatarAndSecondaryAction.args = {
  content: [
    {
      iconAvatar: { children: 'MO' },
      children: { primary: 'primary', secondary: 'dsfds' },
      secondaryIcon: { children: <DeleteIcon />, edge: 'end' },
    },
    {
      iconAvatar: { children: 'MO' },
      children: { primary: 'primary', secondary: 'dsfds' },
      secondaryIcon: { children: <DeleteIcon />, edge: 'end' },
    },
    {
      iconAvatar: { children: 'MO' },
      children: { primary: 'primary', secondary: 'dsfds' },
      secondaryIcon: { children: <DeleteIcon />, edge: 'end' },
    },
  ],
  title: {
    iconAvatar: { children: 'TI' },
    children: <p>Titulo</p>,
  },
};
