import { ComponentMeta, ComponentStory } from '@storybook/react';
import React from 'react';
import MediaPlaceholderImage from './index';

export default {
  title: 'MediaPlaceholderImage',
  component: MediaPlaceholderImage,
} as ComponentMeta<typeof MediaPlaceholderImage>;

const Template: ComponentStory<typeof MediaPlaceholderImage> = () => (
  <MediaPlaceholderImage />
);

export const StandardMediaPlaceholderImage = Template.bind({});
