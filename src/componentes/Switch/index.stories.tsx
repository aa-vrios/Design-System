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

export const VariantDisabled = Template.bind({});
VariantDisabled.args = {
  disabled: true,
};

export const VariantSmall = Template.bind({});
VariantSmall.args = {
  size: 'small',
  disabled: false,
};
