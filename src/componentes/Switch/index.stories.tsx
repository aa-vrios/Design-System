import { ComponentMeta, ComponentStory } from '@storybook/react';
import React from 'react';
import Switch from './index';

export default {
  title: 'Switch',
  component: Switch,
} as ComponentMeta<typeof Switch>;

const Template: ComponentStory<typeof Switch> = (args) => <Switch {...args} />;

export const VariantStandard = Template.bind({});
VariantStandard.args = {
  disabled: false,
};

/* You can provide a label to the Switch thanks to the FormControlLabel component. */

/* export const VariantWithLabel = Template.bind({});
VariantWithLabel.args = {
  disabled: false,
  label: 'Label',
}; */

export const VariantDisabled = Template.bind({});
VariantDisabled.args = {
  disabled: true,
};

export const VariantSmall = Template.bind({});
VariantSmall.args = {
  size: 'small',
  disabled: false,
};
