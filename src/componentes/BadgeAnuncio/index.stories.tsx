import { ComponentMeta, ComponentStory } from '@storybook/react';
import React from 'react';
import BadgeAnuncio from '.';

export default {
  title: 'BadgeAnuncio',
  component: BadgeAnuncio,
} as ComponentMeta<typeof BadgeAnuncio>;

const Template: ComponentStory<typeof BadgeAnuncio> = (args) => (
  <BadgeAnuncio {...args} />
);

export const Gold = Template.bind({});
Gold.args = {
  badge: 'gold',
  text: 'Gold',
};

export const Premium = Template.bind({});
Premium.args = {
  badge: 'premium',
  text: 'Premium',
};

export const MunicipalAuthorization = Template.bind({});
MunicipalAuthorization.args = {
  badge: 'municipalAuthorization',
  text: 'Hab. municipal',
};

export const OnlineBooking = Template.bind({});
OnlineBooking.args = {
  badge: 'onlineBooking',
  text: 'Reserva online',
};

export const Featured = Template.bind({});
Featured.args = {
  badge: 'featured',
  text: 'Destacado',
};
