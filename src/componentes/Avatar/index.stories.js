import React from 'react';
import Avatar from './index';
import SVG from '../../images/avatar.svg';

export default {
  title: 'Avatar',
  component: Avatar,
};

// Convierto los booleans true y false a números con el operador "+" para poder pasarlos como props.
const props = {
  variant: {
    circular: 'circular',
    square: 'square',
    rounded: 'rounded',
  },
  initials: 'OP',
  src: SVG,
  alt: 'avatar',
  badge: {
    true: +true,
    false: +false,
  },
};

const Template = (args) => (
  <div style={{ display: 'flex', gap: '1rem' }}>
    <Avatar
      variant={props.variant.circular}
      badge={props.badge.false}
      {...args}
    />
    <Avatar
      variant={props.variant.square}
      badge={props.badge.false}
      {...args}
    />
    <Avatar
      variant={props.variant.rounded}
      badge={props.badge.false}
      {...args}
    />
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
  badge: props.badge.true,
};

export const Small = Template.bind({});
Small.args = {
  src: props.src,
  alt: props.alt,
  badge: props.badge.true,
  small: +true,
};
