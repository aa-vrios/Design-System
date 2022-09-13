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
  content: [{ children: 'hola', iconAvatar: 'MO' }],
};

export const VariantAvatar = Template.bind({});
VariantAvatar.args = {
  content: [
    {
      iconAvatar: 'MO',
      children: 'hola',
    },
    {
      iconAvatar: 'MO',
      children: 'hola',
    },
    {
      iconAvatar: 'MO',
      children: 'hola',
    },
    {
      iconAvatar: 'MO',
      children: 'hola',
    },
  ],
};

export const VariantSecondaryAction = Template.bind({});
VariantSecondaryAction.args = {
  content: [
    {
      children: 'hola',
      secondaryIcon: { children: <DeleteIcon />, edge: 'end' },
    },
  ],
};

export const VariantAvatarAndSecondaryAction = Template.bind({});
VariantAvatarAndSecondaryAction.args = {
  content: [
    {
      iconAvatar: 'MO',
      children: 'hola',
      secondaryIcon: { children: <DeleteIcon />, edge: 'end' },
    },
    {
      iconAvatar: 'MO',
      children: 'hola',
      secondaryIcon: { children: <DeleteIcon />, edge: 'end' },
    },
    {
      iconAvatar: 'MO',
      children: 'hola',
      secondaryIcon: { children: <DeleteIcon />, edge: 'end' },
    },
  ],
  title: 'titulo',
  itemPadding: '50px 50px',
};
