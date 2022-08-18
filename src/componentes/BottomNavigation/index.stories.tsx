import { ComponentMeta, ComponentStory } from '@storybook/react';
import React from 'react';
import BottonNavigation from '.';

import LocationOnIcon from '@mui/icons-material/LocationOn';

export default {
  title: 'BottonNavigation',
  component: BottonNavigation,
} as ComponentMeta<typeof BottonNavigation>;

const Template: ComponentStory<typeof BottonNavigation> = (args) => (
  <BottonNavigation {...args} />
);

export const General = Template.bind({});
General.args = {
  showLabels: true,
  options: [
    {
      label: 'Home',
      icon: <LocationOnIcon />,
    },
    {
      label: 'Favoritos',
      icon: <LocationOnIcon />,
    },
    {
      label: 'Perfil',
      icon: <LocationOnIcon />,
    },
  ],
};
