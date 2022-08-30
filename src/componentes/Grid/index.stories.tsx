import { ComponentMeta, ComponentStory } from '@storybook/react';
import React from 'react';
import Grid from '.';
import { INITIAL_VIEWPORTS } from '@storybook/addon-viewport';

export default {
  title: 'Grid',
  component: Grid,
  parameters: {
    //Exportar la vista mobile por defecto para este componente
    viewport: {
      //👇 The viewports you want to use
      viewports: INITIAL_VIEWPORTS,
      //👇 Your own default viewport
      defaultViewport: 'galaxys9',
    },
  },
} as ComponentMeta<typeof Grid>;

/* Así sería para agregar una vista default para cada export

export const MyStory: ComponentStory<typeof Grid> = () => <Grid />;
MyStory.parameters = {
  viewport: {
    defaultViewport: 'iphonex',
  },
}; 

*/

const Template: ComponentStory<typeof Grid> = ({
  container,
  item,
  columns,
  direction,
  xs,
  ...args
}) => (
  <Grid {...args} direction={direction} container={container} columns={columns}>
    <Grid xs={xs} item={item}>
      Test 1
    </Grid>
    <Grid xs={xs} item={item}>
      Test 2
    </Grid>
    <Grid xs={xs} item={item}>
      Test 3
    </Grid>
    <Grid xs={xs} item={item}>
      Test 4
    </Grid>
  </Grid>
);

export const GridRow4 = Template.bind({});
GridRow4.args = {
  direction: 'row',
  container: 'true',
  columns: 12,
  item: 'true',
  xs: 3,
};

export const GridColumn4 = Template.bind({});
GridColumn4.args = {
  direction: 'column',
  container: 'true',
  columns: 12,
  item: 'true',
};
