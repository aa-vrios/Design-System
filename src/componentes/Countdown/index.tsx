import { TimerOutlined } from '@mui/icons-material';
import { Alert, Typography, styled } from '@mui/material';
import React from 'react';
import useCountdown from './hooks/useCountdown';

interface ICountdown {
  icon?: JSX.Element;
  limitTime: string;
  text?: string;
  onComplete?: () => void;
}

const StyledCountdownText = styled(Typography)`
  color: #000000de;
  font-family: 'Plus Jakarta Sans', sans-serif;
  font-weight: 400;
  font-size: 1rem;
  line-height: 1.5rem;
`;

const Countdown = ({ icon, limitTime, text, onComplete }: ICountdown) => {
  const time = useCountdown(limitTime, onComplete);
  return (
    <Alert
      icon={icon || <TimerOutlined fontSize="medium" />}
      severity="warning"
    >
      <StyledCountdownText variant="body2">
        {text || 'Tiempo restante:'}
        &nbsp;
        {time}
      </StyledCountdownText>
    </Alert>
  );
};

export default Countdown;
