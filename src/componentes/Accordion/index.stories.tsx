import { ComponentMeta, ComponentStory } from '@storybook/react';
import React from 'react';
import Accordion from '.';

export default {
  title: 'Accordion',
  component: Accordion,
} as ComponentMeta<typeof Accordion>;

const Template: ComponentStory<typeof Accordion> = (args) => (
  <Accordion {...args} />
);

export const AccordionTemplate = Template.bind({});
AccordionTemplate.args = {
  accordionProps: [
    {
      title: 'Bienvenidos',
      subtitle: 'Hola amigos',
      body: 'lorem ipsum dolor',
    },
    {
      title: 'Bienvenidos',
      subtitle: 'Hola amigos',
      body: 'lorem ipsum dolor',
    },
  ],
};
