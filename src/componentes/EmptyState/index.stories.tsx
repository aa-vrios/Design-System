import { ComponentMeta, ComponentStory } from '@storybook/react';
import React from 'react';
import EmptyState from './index';
import { Typography } from '@mui/material';

export default {
  title: 'EmptyState',
  component: EmptyState,
} as ComponentMeta<typeof EmptyState>;

const Template: ComponentStory<typeof EmptyState> = (args) => (
  <EmptyState {...args} />
);
const defaultProps = {
  title: 'Title empty state',
  body: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Quisquam dolorum architecto debitis, delectus voluptatibus quos animi ad? Sapiente consequuntur, dolor quae, nam, minima hic exercitationem praesentium totam reiciendis recusandae debitis?',
};
const defaultPropsWithButton = {
  ...defaultProps,
  buttonProps: {
    variant: 'contained',
    children: 'Label',
    onClick: () => {
      alert('Woohoo!');
    },
  },
};
export const EmptyStateWithReactNode = Template.bind({});
EmptyStateWithReactNode.args = {
  illustrationProps: { name: 'PrintingInvoice', color: 'primary' },
  title: 'Title empty state',
  body: (
    <>
      <Typography variant="body1" align="center">
        Esto es una prueba asignando nodos
      </Typography>
      <Typography variant="body1" align="center">
        Esto es una prueba asignando nodos
      </Typography>
    </>
  ),
};
