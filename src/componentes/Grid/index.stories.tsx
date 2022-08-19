import { ComponentMeta, ComponentStory } from '@storybook/react';
import React from 'react';
import Grid from '.';

export default {
  title: 'Grid',
  component: Grid,
} as ComponentMeta<typeof Grid>;

const Template: ComponentStory<typeof Grid> = (args) => <Grid {...args} />;

export const GridRow4 = Template.bind({});
GridRow4.args = {
  direction: 'row',
  columns: 3,
  container: 'true',
  columnSpacing: 1,
  item: 'true',
};
