import React from 'react';
import Lists from '.';
import DeleteIcon from '@mui/icons-material/Delete';
import { ComponentMeta, ComponentStory } from '@storybook/react';
import { IconButton, Typography } from '@mui/material';
import EmailIcon from '@mui/icons-material/Email';
import ArrowForwardIosOutlinedIcon from '@mui/icons-material/ArrowForwardIosOutlined';

export default {
  title: 'List',
  component: Lists,
} as ComponentMeta<typeof Lists>;

const Template: ComponentStory<typeof Lists> = (args) => <Lists {...args} />;

export const VariantPrimary = Template.bind({});
VariantPrimary.args = {
  content: [
    { primaryContent: 'Lorem ipsum...' },
    { primaryContent: 'Lorem ipsum...' },
    { primaryContent: 'Lorem ipsum...' },
    { primaryContent: 'Lorem ipsum...' },
    { primaryContent: 'Lorem ipsum...' },
  ],
};

export const VariantPrimaryWithSubheading = Template.bind({});
VariantPrimaryWithSubheading.args = {
  content: [
    { primaryContent: 'Lorem ipsum...', secondaryContent: 'Calle Falsa 123' },
    { primaryContent: 'Lorem ipsum...', secondaryContent: 'Calle Falsa 123' },
    { primaryContent: 'Lorem ipsum...', secondaryContent: 'Calle Falsa 123' },
    { primaryContent: 'Lorem ipsum...', secondaryContent: 'Calle Falsa 123' },
    { primaryContent: 'Lorem ipsum...', secondaryContent: 'Calle Falsa 123' },
  ],
};

export const VariantAvatar = Template.bind({});
VariantAvatar.args = {
  content: [
    {
      avatar: {
        src: 'https://cdn.pixabay.com/photo/2021/05/23/21/42/amogus-6277360_960_720.png',
        variant: 'rounded',
      },
      primaryContent: 'Lorem ipsum...',
      secondaryContent: 'Calle Falsa 123',
    },
    {
      avatar: {
        src: 'https://cdn.pixabay.com/photo/2021/05/23/21/42/amogus-6277360_960_720.png',
        variant: 'rounded',
      },
      primaryContent: 'Lorem ipsum...',
      secondaryContent: 'Calle Falsa 123',
    },
    {
      avatar: {
        src: 'https://cdn.pixabay.com/photo/2021/05/23/21/42/amogus-6277360_960_720.png',
        variant: 'rounded',
      },
      primaryContent: 'Lorem ipsum...',
      secondaryContent: 'Calle Falsa 123',
    },
    {
      avatar: {
        src: 'https://cdn.pixabay.com/photo/2021/05/23/21/42/amogus-6277360_960_720.png',
        variant: 'rounded',
      },
      primaryContent: 'Lorem ipsum...',
      secondaryContent: 'Calle Falsa 123',
    },
    {
      avatar: {
        src: 'https://cdn.pixabay.com/photo/2021/05/23/21/42/amogus-6277360_960_720.png',
        variant: 'rounded',
      },
      primaryContent: 'Lorem ipsum...',
      secondaryContent: 'Calle Falsa 123',
    },
  ],
};

export const VariantPrimaryIcon = Template.bind({});
VariantPrimaryIcon.args = {
  content: [
    {
      primaryIcon: <EmailIcon />,
      primaryContent: 'Lorem ipsum...',
    },
    {
      primaryIcon: <EmailIcon />,
      primaryContent: 'Lorem ipsum...',
    },
    {
      primaryIcon: <EmailIcon />,
      primaryContent: 'Lorem ipsum...',
    },
    {
      primaryIcon: <EmailIcon />,
      primaryContent: 'Lorem ipsum...',
    },
    {
      primaryIcon: <EmailIcon />,
      primaryContent: 'Lorem ipsum...',
    },
  ],
};

export const VariantSecondaryAction = Template.bind({});
VariantSecondaryAction.args = {
  content: [
    {
      primaryContent: 'Lorem ipsum...',
      secondaryAction: (
        <IconButton>
          <DeleteIcon />
        </IconButton>
      ),
    },
    {
      primaryContent: 'Lorem ipsum...',
      secondaryAction: (
        <IconButton>
          <DeleteIcon />
        </IconButton>
      ),
    },
    {
      primaryContent: 'Lorem ipsum...',
      secondaryAction: (
        <IconButton>
          <DeleteIcon />
        </IconButton>
      ),
    },
    {
      primaryContent: 'Lorem ipsum...',
      secondaryAction: (
        <IconButton>
          <DeleteIcon />
        </IconButton>
      ),
    },
    {
      primaryContent: 'Lorem ipsum...',
      secondaryAction: (
        <IconButton>
          <DeleteIcon />
        </IconButton>
      ),
    },
  ],
};

export const VariantAvatarAndSecondaryActionAndOutlined = Template.bind({});
VariantAvatarAndSecondaryActionAndOutlined.args = {
  content: [
    {
      avatar: { children: 'MO' },
      primaryContent: 'Lorem ipsum...',
      secondaryContent: 'Calle Falsa 123',
      secondaryAction: (
        <IconButton>
          <ArrowForwardIosOutlinedIcon />
        </IconButton>
      ),
    },
    {
      avatar: { children: 'MO' },
      primaryContent: 'Lorem ipsum...',
      secondaryContent: 'Calle Falsa 123',
      secondaryAction: (
        <IconButton>
          <ArrowForwardIosOutlinedIcon />
        </IconButton>
      ),
    },
    {
      avatar: { children: 'MO' },
      primaryContent: 'Lorem ipsum...',
      secondaryContent: 'Calle Falsa 123',
      secondaryAction: (
        <IconButton>
          <ArrowForwardIosOutlinedIcon />
        </IconButton>
      ),
    },
    {
      avatar: { children: 'MO' },
      primaryContent: 'Lorem ipsum...',
      secondaryContent: 'Calle Falsa 123',
      secondaryAction: (
        <IconButton>
          <ArrowForwardIosOutlinedIcon />
        </IconButton>
      ),
    },
  ],
  outlined: true,
  title: 'Título',
};

export const VariantPrimaryIconAndSecondaryActionAndOutlined = Template.bind(
  {},
);
VariantPrimaryIconAndSecondaryActionAndOutlined.args = {
  content: [
    {
      primaryIcon: <EmailIcon />,
      primaryContent: 'Lorem ipsum...',
      secondaryAction: (
        <IconButton>
          <DeleteIcon />
        </IconButton>
      ),
    },
    {
      primaryIcon: <EmailIcon />,
      primaryContent: 'Lorem ipsum...',
      secondaryAction: (
        <IconButton>
          <DeleteIcon />
        </IconButton>
      ),
    },
    {
      primaryIcon: <EmailIcon />,
      primaryContent: 'Lorem ipsum...',
      secondaryAction: (
        <IconButton>
          <DeleteIcon />
        </IconButton>
      ),
    },
    {
      primaryIcon: <EmailIcon />,
      primaryContent: 'Lorem ipsum...',
      secondaryAction: (
        <IconButton>
          <DeleteIcon />
        </IconButton>
      ),
    },
  ],
  outlined: true,
  title: <Typography>Título</Typography>,
};
