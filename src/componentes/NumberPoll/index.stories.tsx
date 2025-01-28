import React from 'react';
import NumberPoll from './NumberPoll';
import { ComponentMeta, ComponentStory } from '@storybook/react';

export default {
  title: 'NumberPoll',
  component: NumberPoll,
} as ComponentMeta<typeof NumberPoll>;

const Template: ComponentStory<typeof NumberPoll> = (args) => (
  <NumberPoll {...args} />
);

const props = {
  text: 'En una escala de 0 a 10, ¿qué tan probable es que recomiendes Alquiler Argentina a un amigo o familiar?',
  handleScore: (score: number) => console.log(`Puntuación: ${score}`),
};

export const Example = Template.bind({});
Example.args = {
  ...props,
  score: 4,
};

export const Error = Template.bind({});
Error.args = {
  ...props,
  error: true,
};
