import { ComponentMeta, ComponentStory } from '@storybook/react';
import React from 'react';
import Card from './index';

export default {
  title: 'Card',
  component: Card,
} as ComponentMeta<typeof Card>;

const Template: ComponentStory<typeof Card> = (args) => <Card {...args} />;

export const CardTemplate = Template.bind({});
CardTemplate.args = {
  children: '',
};
