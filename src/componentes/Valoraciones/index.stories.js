import React from 'react';
import Valoraciones from '.';

export default {
  title: 'Valoraciones',
  component: Valoraciones,
};

const Template = (args) => <Valoraciones {...args} />;

export const ValoracionPromedio = Template.bind({});
ValoracionPromedio.args = {
  average: '4.9',
  children: '',
  anchor: 'valoracionPromedio',
};

export const ValoracionTotal = Template.bind({});
ValoracionTotal.args = {
  average: '4.9',
  children: '12',
  anchor: 'valoracionTotal',
};

export const ValoracionLink = Template.bind({});
ValoracionLink.args = {
  average: '4.9',
  children: '1',
  anchor: 'valoracionLink',
  href: './',
};
