import React from 'react';
import Link from './Index';

export default {
  title: 'Link',
  component: Link,
};

const Template = (args) => <Link {...args} />;

export const variantPrimaryUnderlineAlways = Template.bind({});
variantPrimaryUnderlineAlways.args = {
  children: 'Link',
  color: 'primary',
  underline: 'always',
};

export const variantPrimaryUnderlineHover = Template.bind({});
variantPrimaryUnderlineHover.args = {
  children: 'Link',
  color: 'primary',
  underline: 'hover',
};

export const variantPrimaryUnderlineNone = Template.bind({});
variantPrimaryUnderlineNone.args = {
  children: 'Link',
  color: 'primary',
  underline: 'none',
};

export const variantInheritUnderlineAlways = Template.bind({});
variantInheritUnderlineAlways.args = {
  children: 'Link',
  color: 'inherit',
  underline: 'always',
};

export const variantInheritUnderlineHover = Template.bind({});
variantInheritUnderlineHover.args = {
  children: 'Link',
  color: 'inherit',
  underline: 'hover',
};

export const variantInheritUnderlineNone = Template.bind({});
variantInheritUnderlineNone.args = {
  children: 'Link',
  color: 'inherit',
  underline: 'none',
};
