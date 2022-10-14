import { ComponentMeta, ComponentStory } from '@storybook/react';
import React from 'react';
import ButtonGroup from '.';
import Buttons from '../Button';

export default {
  title: 'ButtonGroup',
  component: ButtonGroup,
} as ComponentMeta<typeof ButtonGroup>;

const Template: ComponentStory<typeof ButtonGroup> = ({ ...args }) => (
  <ButtonGroup {...args}>
    <Buttons>One</Buttons>
    <Buttons>Two</Buttons>
    <Buttons>Three</Buttons>
  </ButtonGroup>
);

export const ButtonGroupDefault = Template.bind({});
ButtonGroupDefault.args = {
  ariaLabel: 'default button group',
};

export const ButtonGroupSmall = Template.bind({});
ButtonGroupSmall.args = {
  size: 'small',
};

export const ButtonGroupVertical = Template.bind({});
ButtonGroupVertical.args = {
  orientation: 'vertical',
};
