import React from 'react';
import Breadcrums from '.';

export default {
  title: 'Breadcrums',
  component: Breadcrums,
};

const DUMMY_LINKS = [
  {
    href: 'https://www.alquilerargentina.com/',
    children: 'Villa carlos paz',
    color: undefined,
    target: undefined,
    underline: undefined,
  },
  {
    href: 'https://www.alquilerargentina.com/',
    children: 'Cordoba',
    color: undefined,
    target: undefined,
    underline: undefined,
  },
  {
    href: 'https://www.alquilerargentina.com/',
    children: 'Argentina',
    color: undefined,
    target: undefined,
    underline: undefined,
  },
];

const Template = (args) => <Breadcrums {...args} />;

export const conSeparador = Template.bind({});
conSeparador.args = {
  separator: '-',
  linkAttribute: DUMMY_LINKS,
};

export const linkColorInherit = Template.bind({});
linkColorInherit.args = {
  separator: '-',
  linkAttribute: DUMMY_LINKS.map((v) => ({ ...v, color: 'inherit' })),
};

export const linkTargetBlank = Template.bind({});
linkTargetBlank.args = {
  separator: '-',
  linkAttribute: DUMMY_LINKS.map((v) => ({ ...v, target: '_blank' })),
};

export const linkUnderlineNone = Template.bind({});
linkUnderlineNone.args = {
  separator: '-',
  linkAttribute: DUMMY_LINKS.map((v) => ({ ...v, underline: 'none' })),
};
