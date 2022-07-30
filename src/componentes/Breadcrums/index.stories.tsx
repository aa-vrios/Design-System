import { ComponentMeta, ComponentStory } from '@storybook/react';
import React from 'react';
import Breadcrums from '.';

export default {
  title: 'Breadcrums',
  component: Breadcrums,
} as ComponentMeta<typeof Breadcrums>;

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

const Template: ComponentStory<typeof Breadcrums> = (args) => (
  <Breadcrums {...args} />
);

export const ConSeparador = Template.bind({});
ConSeparador.args = {
  separator: '-',
  linkAttribute: DUMMY_LINKS,
};

export const LinkColorInherit = Template.bind({});
LinkColorInherit.args = {
  separator: '-',
  linkAttribute: DUMMY_LINKS.map((v) => ({ ...v, color: 'inherit' })),
};

export const LinkTargetBlank = Template.bind({});
LinkTargetBlank.args = {
  separator: '-',
  linkAttribute: DUMMY_LINKS.map((v) => ({ ...v, target: '_blank' })),
};

export const LinkUnderlineNone = Template.bind({});
LinkUnderlineNone.args = {
  separator: '-',
  linkAttribute: DUMMY_LINKS.map((v) => ({ ...v, underline: 'none' })),
};
