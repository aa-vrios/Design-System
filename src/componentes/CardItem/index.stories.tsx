import { ComponentMeta, ComponentStory } from '@storybook/react';
import React from 'react';
import CardItem from './index';
import HeaderCard from './stories/HeaderCard';
import MainCard from './stories/MainCard';
import FooterCard from './stories/FooterCard';
import { Box } from '@mui/material';
import { ThemeProvider } from '@mui/material';
import themeAA from '../../styles/theme';
export default {
  title: 'CardItem',
  component: CardItem,
} as ComponentMeta<typeof CardItem>;

const Template: ComponentStory<typeof CardItem> = (args) => (
  <ThemeProvider theme={themeAA}>
    <Box padding="1rem">
      <CardItem width={'900px'} height={'192px'} direction={'row'} {...args} />
    </Box>
  </ThemeProvider>
);

const headerDefault = {
  imageUrl:
    'https://fotos.alquilerargentina.com/v7/propiedades/rw18/rw18-Cabana-6BNSBYP9.jpg?p=listado_md',
  isPremium: true,
  isFeatured: true,
  isFavorite: false,
  isGold: true,
};
const mainDefault = {
  title: 'Cabañas con acceso al río San Antonio con vistas a las sierras',
  subtitle: 'San Antonio de Arredondo',
  isNew: false,
  capacity: 3,
  propertyType: 'Casa',
  valoration: 4.9,
};
const footerDefault = {
  quantityTypologies: 4,
  guestsPerNight: 2,
  price: 27500,
  isSiro: false,
  isFlexibleCancellation: false,
  isFreeCancellation: true,
};

export const DefaultCardAd = Template.bind({});
DefaultCardAd.args = {
  firstComponent: <HeaderCard {...headerDefault} />,
  secondComponent: <MainCard {...mainDefault} />,
  thirdComponent: <FooterCard {...footerDefault} />,
};
