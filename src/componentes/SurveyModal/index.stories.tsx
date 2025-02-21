import React from 'react';
import { Meta, ComponentStory } from '@storybook/react';
import SurveyModal from './index';

export default {
  title: 'SurveyModal',
  component: SurveyModal,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} as Meta<typeof SurveyModal>;

const Template: ComponentStory<typeof SurveyModal> = (args) => (
  <SurveyModal {...args} />
);

export const Default = Template.bind({});
Default.args = {
  selected: 0,
  onError: false,
  nextScreen: true,
  messageValue: 'aa',
  title: 'Comentario adicional',
  buttonText: 'Valorar',
  finish: false,
  handleSelect: console.log,
  onNext: console.log,
  handleFinish: console.log,
  handleChange: console.log,
  handleClose: console.log,
};
