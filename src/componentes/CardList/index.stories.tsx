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

export const CardTemplateTwoTypologyDiscount = Template.bind({});
CardTemplateTwoTypologyDiscount.args = {
  image: imageFeatured,
  title: 'Cabañas con acceso al río San Antonio con vistas a las sierras',
  subtitle: 'San Antonio de Arredondo',
  isPremium: true,
  setFavorite: () => true,
  valoration: 4.9,
  priceWithDiscount: 25500,
  price: 27500,
  flexibleCancellation: true,
  quantityTypologies: 4,
  capacity: 3,
  guestsPerNight: 2,
};

export const CardTemplateTwoTypologyRegularPrice = Template.bind({});
CardTemplateTwoTypologyRegularPrice.args = {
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
};

export const CardTemplateOneTypologyDiscount = Template.bind({});
CardTemplateOneTypologyDiscount.args = {
  image: imageFeatured,
  title: 'Cabañas con acceso al río San Antonio con vistas a las sierras',
  subtitle: 'San Antonio de Arredondo',
  isPremium: true,
  setFavorite: () => true,
  valoration: 4.9,
  priceWithDiscount: 22000,
  price: 27500,
  flexibleCancellation: true,
  quantityTypologies: 1,
  capacity: 3,
  guestsPerNight: 2,
};

export const CardTemplateOneTypologyFlexibleCancellation = Template.bind({});
CardTemplateOneTypologyFlexibleCancellation.args = {
  image: imageFeatured,
  title: 'Cabañas con acceso al río San Antonio con vistas a las sierras',
  subtitle: 'San Antonio de Arredondo',
  isPremium: true,
  setFavorite: () => true,
  valoration: 4.9,
  price: 27500,
  quantityTypologies: 1,
  capacity: 3,
  guestsPerNight: 2,
  isNew: true,
};

export const CardTemplateOneTypologyNotValoration = Template.bind({});
CardTemplateOneTypologyNotValoration.args = {
  image: imageFeatured,
  title: 'Cabañas con acceso al río San Antonio con vistas a las sierras',
  subtitle: 'San Antonio de Arredondo',
  isPremium: true,
  setFavorite: () => true,
  price: 27500,
  quantityTypologies: 1,
  capacity: 3,
  guestsPerNight: 2,
};
export const CardTemplateOneTypologyConsultPrice = Template.bind({});
CardTemplateOneTypologyConsultPrice.args = {
  image: imageFeatured,
  title: 'Cabañas con acceso al río San Antonio con vistas a las sierras',
  subtitle: 'San Antonio de Arredondo',
  isPremium: true,
  setFavorite: () => true,
  quantityTypologies: 1,
  capacity: 3,
  guestsPerNight: 2,
};
