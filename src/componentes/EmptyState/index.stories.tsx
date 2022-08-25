import { ComponentMeta, ComponentStory } from '@storybook/react';
import React from 'react';
import EmptyState from './index';

export default {
  title: 'EmptyState',
  component: EmptyState,
} as ComponentMeta<typeof EmptyState>;

const Template: ComponentStory<typeof EmptyState> = (args) => (
  <EmptyState {...args} />
);

export const StandardEmptyState = Template.bind({});
StandardEmptyState.args = {
  illustrationProps: { name: 'FliyingKite', color: 'primary' },
  title: 'Title empty state',
  body: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Quisquam dolorum architecto debitis, delectus voluptatibus quos animi ad? Sapiente consequuntur, dolor quae, nam, minima hic exercitationem praesentium totam reiciendis recusandae debitis?',
};

export const EmptyStateWithButton = Template.bind({});
EmptyStateWithButton.args = {
  illustrationProps: { name: 'FliyingKite', color: 'secondary' },
  title: 'Title empty state',
  body: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Quisquam dolorum architecto debitis, delectus voluptatibus quos animi ad? Sapiente consequuntur, dolor quae, nam, minima hic exercitationem praesentium totam reiciendis recusandae debitis?',
  buttonProps: {
    variant: 'contained',
    children: 'Label',
    onClick: () => {
      alert('Woohoo!');
    },
  },
};
