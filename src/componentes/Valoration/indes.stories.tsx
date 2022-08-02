import { ComponentMeta, ComponentStory } from '@storybook/react';
import React from 'react';
import Valoration from '.';

export default {
  title: 'Valoration',
  component: Valoration,
} as ComponentMeta<typeof Valoration>;

const Template: ComponentStory<typeof Valoration> = (args) => (
  <Valoration {...args} />
);

export const ValorationDefault = Template.bind({});
ValorationDefault.args = {
  listItemText: { primary: 'Juan Carranza', secondary: 'San Juan' },
  iconAvatar: { children: 'MO' },
  ratingNumber: 4,
  coment:
    'El lugar hermoso, excelente ubicación y el departamento todo de diez. Patio verde, pileta divina y sobre todo una atención de lujo por parte de Claudia y Rafael. Super recomendable, nosotros volveremos. Saludos',
};
