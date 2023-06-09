import { ComponentMeta, ComponentStory } from '@storybook/react';
import React from 'react';
import CardItem from './index';
import { Box } from '@mui/material';
import { ThemeProvider } from '@mui/material';
import themeAA from '../../styles/theme';
export default {
  title: 'CardItem',
  component: CardItem,
} as ComponentMeta<typeof CardItem>;

const Template: ComponentStory<typeof CardItem> = (args) => (
  <ThemeProvider theme={themeAA}>
    <Box padding="1rem">
      <CardItem width={'900px'} height={'192px'} direction={'row'} {...args} />
    </Box>
  </ThemeProvider>
);

export const DefaultCardAd = Template.bind({});
DefaultCardAd.args = {
  firstComponent: 'hola',
  secondComponent: 'prueba',
  thirdComponent: 'final',
};
