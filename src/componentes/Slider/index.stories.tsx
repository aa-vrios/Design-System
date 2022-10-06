import { ComponentMeta, ComponentStory } from '@storybook/react';
import React from 'react';
import Slider from './index';

export default {
  title: 'Slider',
  component: Slider,
} as ComponentMeta<typeof Slider>;

const Template: ComponentStory<typeof Slider> = (args) => <Slider {...args} />;

export const VariantStandard = Template.bind({});
VariantStandard.args = {
  arialabel: 'Valor',
  defaultValue: 50,
  valueLabelDisplay: 'auto',
};

export const VariantMarks = Template.bind({});
VariantMarks.args = {
  arialabel: 'Kilómetros',
  defaultValue: 30,
  valueLabelDisplay: 'on',
  step: 10,
  min: 10,
  max: 100,
  marks: true,
};

/* The slider can be used to set the start and end of a range by supplying 
an array of values to the value prop. */
