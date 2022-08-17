import { ComponentMeta, ComponentStory } from '@storybook/react';
import React from 'react';
import Ratings from './index';

export default {
  title: 'Ratings',
  component: Ratings,
} as ComponentMeta<typeof Ratings>;

const Template: ComponentStory<typeof Ratings> = (args) => (
  <Ratings {...args} />
);

export const DefaultRating = Template.bind({});
DefaultRating.args = {
  defaultValue: 5,
  readOnly: true,
  max: 5,
  size: 'small',
};
