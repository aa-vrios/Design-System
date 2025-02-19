import React from 'react';
import { Meta, ComponentStory } from '@storybook/react';
import FeedbackAd from './index';
import { IFeedbackData, IUser, IUserSurveyData } from './types';

const mockUser: IUser = {
  id: 'GA1.1.286405047.17344525680',
  email: 'pablo@gmail.com',
  type: 'partner',
};

const mockUserSurveyData: IUserSurveyData = {
  urlSurvey: '/api/survey',
  type: 'new_property',
  user: mockUser,
  version: 'V.19 V4',
  listing_id: 'ls22',
  listing_type: 'SIC',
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
  tags: ['autodocs'],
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
  userSurveyData: mockUserSurveyData,
  updateFeedback: mockUpdateFeedback,
};
