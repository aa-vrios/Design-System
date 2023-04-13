import { ComponentMeta, ComponentStory } from '@storybook/react';
import React from 'react';
import Tooltip from './index';
import { InfoOutlined } from '@mui/icons-material';
import { Box, ThemeProvider } from '@mui/material';
import themeAA from '../../styles/theme';

export default {
  title: 'Tooltip',
  component: Tooltip,
} as ComponentMeta<typeof Tooltip>;

const Template: ComponentStory<typeof Tooltip> = (args) => (
  <ThemeProvider theme={themeAA}>
    <Box
      display="flex"
      justifyContent="center"
      alignItems="center"
      height="200px"
    >
      <Tooltip {...args}>
        <InfoOutlined />
      </Tooltip>
    </Box>
  </ThemeProvider>
);
const propsDefaultWithoutArrow = {
  title: 'My Tooltip',
};

const propsDefault = {
  ...propsDefaultWithoutArrow,
  arrow: true,
};
const prospDefaultWithoutArrowVariantSecondary = {
  ...propsDefaultWithoutArrow,
  variant: 'secondary',
};
const propsDefaultVariantSecondary = {
  ...prospDefaultWithoutArrowVariantSecondary,
  arrow: true,
};
export const TooltipWithoutArrow = Template.bind({});
TooltipWithoutArrow.args = { ...propsDefaultWithoutArrow };

export const TooltipUp = Template.bind({});
TooltipUp.args = {
  ...propsDefault,
  placement: 'top',
};

export const TooltipDown = Template.bind({});
TooltipDown.args = {
  ...propsDefault,
  placement: 'bottom',
};

export const TooltipLeft = Template.bind({});
TooltipLeft.args = {
  ...propsDefault,
  placement: 'left',
};

export const TooltipRight = Template.bind({});
TooltipRight.args = {
  ...propsDefault,
  placement: 'right',
};

export const TooltipVariantSecondaryWithoutArrow = Template.bind({});
TooltipVariantSecondaryWithoutArrow.args = {
  ...prospDefaultWithoutArrowVariantSecondary,
};

export const TooltipVariantSecondaryUp = Template.bind({});
TooltipVariantSecondaryUp.args = {
  ...propsDefaultVariantSecondary,
  placement: 'top',
};

export const TooltipVariantSecondaryDown = Template.bind({});
TooltipVariantSecondaryDown.args = {
  ...propsDefaultVariantSecondary,
  placement: 'bottom',
};

export const TooltipVariantSecondaryLeft = Template.bind({});
TooltipVariantSecondaryLeft.args = {
  ...propsDefaultVariantSecondary,
  placement: 'left',
};

export const TooltipVariantSecondaryRight = Template.bind({});
TooltipVariantSecondaryRight.args = {
  ...propsDefaultVariantSecondary,
  placement: 'right',
};
