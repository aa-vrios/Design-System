import { ComponentMeta, ComponentStory } from '@storybook/react';
import React from 'react';
import CardList from './index';

export default {
  title: 'CardList',
  component: CardList,
} as ComponentMeta<typeof CardList>;

const Template: ComponentStory<typeof CardList> = (args) => (
  <CardList {...args} />
);

const isMobile = window.innerWidth < 600;

const imageFeatured = (
  <img
    height={isMobile ? '100%' : '194px'}
    width={isMobile ? '265px' : '100%'}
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
  setFavorite: () => true,
  valoration: 4.9,
  price: 27500,
  flexibleCancellation: true,
  quantityTypologies: 4,
  capacity: 3,
  guestsPerNight: 2,
  url: 'www.google.com',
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
};

export const CardTemplateOneTypologyFlexibleCancellation = Template.bind({});
CardTemplateOneTypologyFlexibleCancellation.args = {
  ...defaultProps,
  quantityTypologies: 1,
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
