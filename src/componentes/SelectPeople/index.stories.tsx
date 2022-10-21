import { ComponentMeta, ComponentStory } from '@storybook/react';
import React from 'react';
import SelectPeople from './index';

export default {
  title: 'SelectPeople',
  component: SelectPeople,
} as ComponentMeta<typeof SelectPeople>;

const Template: ComponentStory<typeof SelectPeople> = (args) => (
  <SelectPeople {...args} />
);

export const VariantStandard = Template.bind({});
VariantStandard.args = {
  typologyMaxCapacity: 6,
  returnTotalPeople: () => {
    console.log('test');
  },
  returnMascotas: () => {
    console.log('test');
  },
  aceptaMascotas: false,
};
