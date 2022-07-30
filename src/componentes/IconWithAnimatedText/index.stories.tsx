import React from 'react';
import IconWithAnimatedText from './index';
import DeleteOutlinedIcon from '@mui/icons-material/DeleteOutlined';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import { ComponentMeta, ComponentStory } from '@storybook/react';

export default {
  title: 'IconWithAnimatedText',
  component: IconWithAnimatedText,
} as ComponentMeta<typeof IconWithAnimatedText>;

const Template: ComponentStory<typeof IconWithAnimatedText> = (args) => (
  <IconWithAnimatedText {...args} />
);

export const DeleteLeft = Template.bind({});
DeleteLeft.args = {
  children: '¿Eliminar?',
  icon: <DeleteOutlinedIcon />,
  anchor: 'left',
  onClick: () => {
    console.log('Click!');
  },
};

export const DeleteRight = Template.bind({});
DeleteRight.args = {
  children: '¿Eliminar?',
  icon: <DeleteOutlinedIcon />,
  anchor: 'right',
  onClick: () => {
    console.log('Click!');
  },
};

export const EditRight = Template.bind({});
EditRight.args = {
  children: '¿Editar?',
  icon: <EditOutlinedIcon />,
  anchor: 'right',
  onClick: () => {
    console.log('Click!');
  },
};

export const EditLeft = Template.bind({});
EditLeft.args = {
  children: '¿Editar?',
  icon: <EditOutlinedIcon />,
  anchor: 'left',
  onClick: () => {
    console.log('Click!');
  },
};
