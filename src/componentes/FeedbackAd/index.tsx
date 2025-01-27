import React from 'react';
import { Box, styled, useMediaQuery, useTheme } from '@mui/material';
import {
  SentimentDissatisfiedOutlined,
  SentimentNeutralOutlined,
  SentimentSatisfiedOutlined,
  SentimentVeryDissatisfiedOutlined,
  SentimentVerySatisfiedOutlined,
} from '@mui/icons-material';
import useFeedbackAd from './hook/useFeedbackAd';
import FeedbackAdHeader from './components/FeedbackAdHeader';
import FeedbackAdContent from './components/FeedbackAdContent';
import FeedbackAdFooter from './components/FeedbackAdFooter';
import { IFeedbackData, ISurveyData } from './types';

const StyledContainer = styled(Box)`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  box-shadow: 0px 6px 30px 5px rgba(0, 0, 0, 0.12),
    0px 16px 24px 2px rgba(0, 0, 0, 0.14), 0px 8px 10px -5px rgba(0, 0, 0, 0.2);
  border-radius: 0.5rem;
  padding: 1rem;
  background-color: #ffffff;
`;

const icons = [
  { Component: SentimentVeryDissatisfiedOutlined, label: 'Muy bajo', score: 1 },
  { Component: SentimentDissatisfiedOutlined, label: 'Bajo', score: 2 },
  { Component: SentimentNeutralOutlined, label: 'Regular', score: 3 },
  { Component: SentimentSatisfiedOutlined, label: 'Bueno', score: 4 },
  { Component: SentimentVerySatisfiedOutlined, label: 'Excelente', score: 5 },
];

interface IFeedbackAd {
  reference?: string;
  copy: string;
  cta: string;
  ctaBg?: string;
  submitSurvey: (data: ISurveyData) => Promise<void>;
  updateFeedback?: (data: IFeedbackData) => Promise<void>;
}

const FeedbackAd = ({
  reference,
  copy,
  cta,
  ctaBg,
  submitSurvey,
  updateFeedback,
}: IFeedbackAd) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const {
    visible,
    selected,
    onError,
    nextScreen,
    messageValue,
    finish,
    handleSelect,
    onNext,
    handleFinish,
    handleChange,
    handleClose,
    isSubmitting,
  } = useFeedbackAd(reference || '', submitSurvey, updateFeedback);

  if (!visible) return null;

  if (finish)
    return (
      <StyledContainer
        width={isMobile ? 'calc(100vw - 2rem)' : '18.5rem'}
        height={'1.5rem'}
      >
        <FeedbackAdHeader
          title="¡Gracias por tu respuesta!"
          onClose={() => handleClose(true)}
        />
      </StyledContainer>
    );

  return (
    <StyledContainer
      width={isMobile ? 'calc(100vw - 2rem)' : '18.5rem'}
      height={!nextScreen ? '12.34rem' : '13.375rem'}
    >
      <FeedbackAdHeader
        title={nextScreen ? 'Comentario adicional' : copy}
        onClose={handleClose}
      />
      <FeedbackAdContent
        nextScreen={nextScreen}
        icons={icons}
        selected={selected}
        messageValue={messageValue}
        handleSelect={handleSelect}
        handleChange={handleChange}
        onError={onError}
      />
      <FeedbackAdFooter
        nextScreen={nextScreen}
        cta={cta}
        ctaBg={ctaBg || 'rgba(0, 172, 193, 1)'}
        onClick={nextScreen ? handleFinish : onNext}
        isSubmitting={isSubmitting}
      />
    </StyledContainer>
  );
};

export default FeedbackAd;
