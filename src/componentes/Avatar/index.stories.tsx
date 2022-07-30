import React from 'react';
import { ComponentMeta, ComponentStory } from '@storybook/react';
import Avatar from './index';
// eslint-disable-next-line @typescript-eslint/no-var-requires
const SVG: string = require('../../images/avatar.svg').default;

export default {
  title: 'Avatar',
  component: Avatar,
} as ComponentMeta<typeof Avatar>;

// Convierto los booleans true y false a números con el operador "+" para poder pasarlos como props.
const props = {
  initials: 'OP',
  src: SVG,
  alt: 'avatar',
};

const Template: ComponentStory<typeof Avatar> = (args) => (
  <div style={{ display: 'flex', gap: '1rem' }}>
    <Avatar variant="circular" badge={false} {...args} />
    <Avatar variant="square" badge={false} {...args} />
    <Avatar variant="rounded" badge={false} {...args} />
  </div>
);

export const NormalEmpty = Template.bind({});

export const NormalWithInitials = Template.bind({});
NormalWithInitials.args = {
  children: props.initials,
};

export const NormalWithImages = Template.bind({});
NormalWithImages.args = {
  src: props.src,
  alt: props.alt,
};

export const NormalWithBadge = Template.bind({});
NormalWithBadge.args = {
  src: props.src,
  alt: props.alt,
  badge: true,
};

export const Small = Template.bind({});
Small.args = {
  src: props.src,
  alt: props.alt,
  badge: true,
  small: true,
};
