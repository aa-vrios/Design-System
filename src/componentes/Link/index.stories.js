import React from 'react';
import Link from './index';

export default {
  title: 'Link',
  component: Link,
};

const Template = (args) => <Link {...args} />;

export const VariantPrimaryUnderlineAlways = Template.bind({});
VariantPrimaryUnderlineAlways.args = {
  children: 'Link',
  color: 'primary',
  underline: 'always',
};

export const VariantPrimaryUnderlineHover = Template.bind({});
VariantPrimaryUnderlineHover.args = {
  children: 'Link',
  color: 'primary',
  underline: 'hover',
};

export const VariantPrimaryUnderlineNone = Template.bind({});
VariantPrimaryUnderlineNone.args = {
  children: 'Link',
  color: 'primary',
  underline: 'none',
};

export const VariantInheritUnderlineAlways = Template.bind({});
VariantInheritUnderlineAlways.args = {
  children: 'Link',
  color: 'inherit',
  underline: 'always',
};

export const VariantInheritUnderlineHover = Template.bind({});
VariantInheritUnderlineHover.args = {
  children: 'Link',
  color: 'inherit',
  underline: 'hover',
};

export const VariantInheritUnderlineNone = Template.bind({});
VariantInheritUnderlineNone.args = {
  children: 'Link',
  color: 'inherit',
  underline: 'none',
};
