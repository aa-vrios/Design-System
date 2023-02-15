import { ComponentMeta, ComponentStory } from '@storybook/react';
import React from 'react';
import Illustration from './index';

export default {
  title: 'Illustration',
  component: Illustration,
} as ComponentMeta<typeof Illustration>;

const Template: ComponentStory<typeof Illustration> = (args) => (
  <Illustration {...args} />
);

export const DefaultIllustration = Template.bind({});
DefaultIllustration.args = {
  color: 'primary',
  size: 'small',
  name: 'Traveling',
};

export const SecondaryColorAndLarge = Template.bind({});
SecondaryColorAndLarge.args = {
  color: 'secondary',
  size: 'large',
  name: 'SeeYouSoon',
};

export const FullCostum = Template.bind({});
FullCostum.args = {
  color: '#4C6210',
  name: 'NoResults',
  size: 450,
};

export const PrintingInvoiceCase = Template.bind({});
PrintingInvoiceCase.args = {
  color: 'primary',
  name: 'PrintingInvoice',
  size: 450,
};
