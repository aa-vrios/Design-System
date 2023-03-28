import { ComponentMeta, ComponentStory } from '@storybook/react';
import React from 'react';
import CardList from './index';
import { Box } from '@mui/material';
import { ThemeProvider } from '@mui/material';
import themeAA from '../../styles/theme';
export default {
  title: 'CardList',
  component: CardList,
} as ComponentMeta<typeof CardList>;

const Template: ComponentStory<typeof CardList> = (args) => (
  <ThemeProvider theme={themeAA}>
    <Box padding="1rem">
      <CardList {...args} />
    </Box>
  </ThemeProvider>
);

const imageFeatured = (
  <img
    height="100%"
    width="100%"
    src="https://fotos.alquilerargentina.com/v7/propiedades/rw18/rw18-Cabana-6BNSBYP9.jpg?p=listado_md"
    alt="imagen"
    style={{ objectFit: 'cover' }}
  />
);
const defaultProps = {
  image: imageFeatured,
  title: 'Cabañas con acceso al río San Antonio con vistas a las sierras',
  subtitle: 'San Antonio de Arredondo',
  isPremium: true,
  isSiro: false,
  isFlexibleCancellation: false,
  isFreeCancellation: true,
  isNew: false,
  isFavorite: false,
  setFavorite: () => console.log('cambia el estado de isFavorite'),
  valoration: 4.9,
  price: 27500,
  quantityTypologies: 4,
  capacity: 3,
  guestsPerNight: 2,
  openUrl: () => console.log('aqui redirije a una url'),
  propertyType: 'Casa',
};

export const CardTemplateTwoTypologyDiscount = Template.bind({});
CardTemplateTwoTypologyDiscount.args = {
  ...defaultProps,
  priceWithDiscount: 25500,
};

export const CardTemplateTwoTypologyRegularPrice = Template.bind({});
CardTemplateTwoTypologyRegularPrice.args = {
  ...defaultProps,
};

export const CardTemplateOneTypologyDiscount = Template.bind({});
CardTemplateOneTypologyDiscount.args = {
  ...defaultProps,
  priceWithDiscount: 25500,
  quantityTypologies: 1,
  isSiro: true,
};

export const CardTemplateOneTypologyFlexibleCancellation = Template.bind({});
CardTemplateOneTypologyFlexibleCancellation.args = {
  ...defaultProps,
  isFlexibleCancellation: true,
  isFreeCancellation: false,
  quantityTypologies: 1,
};
export const CardTemplateOneTypologyIsNew = Template.bind({});
CardTemplateOneTypologyIsNew.args = {
  ...defaultProps,
  quantityTypologies: 1,
  isNew: true,
};
export const CardTemplateOneTypologyNotValoration = Template.bind({});
CardTemplateOneTypologyNotValoration.args = {
  ...defaultProps,
  valoration: undefined,
};
export const CardTemplateOneTypologyConsultPrice = Template.bind({});
CardTemplateOneTypologyConsultPrice.args = {
  ...defaultProps,
  quantityTypologies: 1,
  price: undefined,
};
