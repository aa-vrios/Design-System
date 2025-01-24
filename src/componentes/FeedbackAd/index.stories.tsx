import React from 'react';
import { Meta, ComponentStory } from '@storybook/react';
import FeedbackAd from './index';
import { IFeedbackData, ISurveyData } from './types';

const mockSubmitSurvey = async (data: ISurveyData) => {
  console.log('Mock submitSurvey called with data:', data);
  return Promise.resolve();
};

const mockUpdateFeedback = async (data: IFeedbackData) => {
  console.log('Mock updateFeedback called with data:', data);
  return Promise.resolve();
};

export default {
  title: 'FeedbackAd',
  component: FeedbackAd,
  parameters: {
    layout: 'centered',
  },
} as Meta<typeof FeedbackAd>;

const Template: ComponentStory<typeof FeedbackAd> = (args) => (
  <FeedbackAd {...args} />
);

export const Default = Template.bind({});
Default.args = {
  copy: '¿Cuál fue tu experiencia cargando tu alojamiento?',
  cta: 'Siguiente',
  ctaBg: 'rgba(0, 172, 193, 1)',
  reference: '93939',
  submitSurvey: mockSubmitSurvey,
  updateFeedback: mockUpdateFeedback,
};
