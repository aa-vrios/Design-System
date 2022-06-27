import React from 'react';
import IconWithAnimatedText from './index';
import DeleteOutlinedIcon from '@mui/icons-material/DeleteOutlined';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';

export default {
  title: 'IconWithAnimatedText',
  component: IconWithAnimatedText,
};

const Template = (args) => <IconWithAnimatedText {...args} />;

export const DeleteLeft = Template.bind({});
DeleteLeft.args = {
  children: '¿Eliminar?',
  icon: <DeleteOutlinedIcon />,
  anchor: 'left',
  onClick: null,
};

export const DeleteRight = Template.bind({});
DeleteRight.args = {
  children: '¿Eliminar?',
  icon: <DeleteOutlinedIcon />,
  anchor: 'right',
  onClick: null,
};

export const EditRight = Template.bind({});
EditRight.args = {
  children: '¿Editar?',
  icon: <EditOutlinedIcon />,
  anchor: 'right',
  timeout: 500,
  onClick: null,
};

export const EditLeft = Template.bind({});
EditLeft.args = {
  children: '¿Editar?',
  icon: <EditOutlinedIcon />,
  anchor: 'left',
  timeout: 500,
  onClick: null,
};
