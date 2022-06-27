import React from 'react';
import Valoraciones from '.';

export default {
  title: 'Valoraciones',
  component: Valoraciones,
};

const Template = (args) => <Valoraciones {...args} />;

export const valoracionPromedio = Template.bind({});
valoracionPromedio.args = {
  average: '4.9',
  children: '',
  anchor: 'valoracionPromedio',
};

export const valoracionTotal = Template.bind({});
valoracionTotal.args = {
  average: '4.9',
  children: '12',
  anchor: 'valoracionTotal',
};

export const valoracionLink = Template.bind({});
valoracionLink.args = {
  average: '4.9',
  children: '1',
  anchor: 'valoracionLink',
  href: './',
};
