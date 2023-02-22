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
export const StandardEmptyState = Template.bind({});
StandardEmptyState.args = {
  ...defaultProps,
  illustrationProps: { name: 'FliyingKite', color: 'primary' },
};

export const EmptyStateWithButton = Template.bind({});
EmptyStateWithButton.args = {
  ...defaultPropsWithButton,
  illustrationProps: { name: 'FliyingKite', color: 'secondary' },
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

export const EmptyStateVariantAlingRightWithButton = Template.bind({});
EmptyStateVariantAlingRightWithButton.args = {
  ...defaultPropsWithButton,
  illustrationProps: { name: 'Nootebok', color: 'primary' },
  variant: 'start',
};
export const EmptyStateVariantAlingCenterWithButton = Template.bind({});
EmptyStateVariantAlingCenterWithButton.args = {
  ...defaultPropsWithButton,
  illustrationProps: { name: 'OnlinePage', color: 'primary' },
  variant: 'center',
};
export const EmptyStateVariantAlingLeftWithButton = Template.bind({});
EmptyStateVariantAlingLeftWithButton.args = {
  ...defaultPropsWithButton,
  illustrationProps: { name: 'Journey', color: 'primary' },
  variant: 'end',
};
