import React from 'react';
import Logo from './index';

export default {
  title: 'Logo',
  component: Logo,
};

const Template = (args) => <Logo {...args} />;

export const LogoNone = Template.bind({});
LogoNone.args = {
  anchor: 'none',
};

export const LogoRight = Template.bind({});
LogoRight.args = {
  anchor: 'right',
};

export const LogoBottom = Template.bind({});
LogoBottom.args = {
  anchor: 'bottom',
};
