import { ComponentMeta, ComponentStory } from '@storybook/react';
import React from 'react';
import Valoraciones from '.';

export default {
  title: 'Valoraciones',
  component: Valoraciones,
} as ComponentMeta<typeof Valoraciones>;

const Template: ComponentStory<typeof Valoraciones> = (args) => (
  <Valoraciones {...args} />
);

export const ValoracionPromedio = Template.bind({});
ValoracionPromedio.args = {
  average: '4.9',
  children: 0,
  anchor: 'valoracionPromedio',
};

export const ValoracionTotal = Template.bind({});
ValoracionTotal.args = {
  average: '4.9',
  children: 12,
  anchor: 'valoracionTotal',
};

export const ValoracionLink = Template.bind({});
ValoracionLink.args = {
  average: '4.9',
  children: 1,
  anchor: 'valoracionLink',
  href: './',
};

export const ValoracionTotalDecimales = Template.bind({});
ValoracionTotalDecimales.args = {
  average: '4.0',
  children: 12,
  anchor: 'valoracionTotal',
};
