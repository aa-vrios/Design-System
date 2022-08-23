import { ComponentMeta, ComponentStory } from '@storybook/react';
import { styled } from '@mui/material';
import React from 'react';
import EmptyState from './index';
import Buttons from '../Button';

const StyledButton = styled(Buttons)`
  padding: 0.5rem 1rem;
  font-weight: 600;
  background-color: #00acc1;
`;

export default {
  title: 'EmptyState',
  component: EmptyState,
} as ComponentMeta<typeof EmptyState>;

const Template: ComponentStory<typeof EmptyState> = (args) => (
  <EmptyState {...args} />
);

export const StandardEmptyState = Template.bind({});
StandardEmptyState.args = {
  illustration: '',
  title: 'Title empty state',
  body: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Quisquam dolorum architecto debitis, delectus voluptatibus quos animi ad? Sapiente consequuntur, dolor quae, nam, minima hic exercitationem praesentium totam reiciendis recusandae debitis?',
};

export const EmptyStateWithButton = Template.bind({});
EmptyStateWithButton.args = {
  illustration: '',
  title: 'Title empty state',
  body: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Quisquam dolorum architecto debitis, delectus voluptatibus quos animi ad? Sapiente consequuntur, dolor quae, nam, minima hic exercitationem praesentium totam reiciendis recusandae debitis?',
  button: <Buttons variant="contained" children="Label" />,
};
