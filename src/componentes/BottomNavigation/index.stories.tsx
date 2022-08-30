import { ComponentMeta, ComponentStory } from '@storybook/react';
import React from 'react';
import BottomNavigation from '.';

import LocationOnIcon from '@mui/icons-material/LocationOn';

export default {
  title: 'BottomNavigation',
  component: BottomNavigation,
} as ComponentMeta<typeof BottomNavigation>;

const Template: ComponentStory<typeof BottomNavigation> = (args) => (
  <BottomNavigation {...args} />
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
