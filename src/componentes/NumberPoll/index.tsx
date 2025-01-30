import React from 'react';
import { Box, Typography, styled } from '@mui/material';
import Button from '../Button';
import useIsMobile from '../../hooks/useIsMobile';

interface INumberPoll {
  error?: boolean;
  score: number | null;
  text: string;
  handleScore: (score: number) => void;
}

const StyledNumberPollContainer = styled(Box)`
  align-items: center;
  border: none;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  max-width: 37.5rem;
`;

const StyledTitle = styled(Typography)`
  font-family: 'Plus Jakarta Sans';
  font-size: 1.25rem;
  font-weight: 700;
  line-height: 2rem;
  text-align: center;
  margin-bottom: 1.5rem;
`;

const StyledRoundedButton = styled(Button)<{ selected: boolean }>`
  color: ${(props) => (props.selected ? '#ffffff' : '#000000de')};
  background-color: ${(props) => (props.selected ? '#00acc1' : '#ffffff')};
  border: ${(props) => (props.selected ? 'none' : '1px solid #0000001f')};
  border-radius: 50px;
  cursor: pointer;
  height: 2.75rem;
  min-width: 0;
  width: 2.75rem;
  &:hover {
    background-color: ${(props) => (props.selected ? '#00acc1' : ' #0000001f')};
  }
`;

const StyledButtonNumber = styled(Typography)`
  font-family: 'Plus Jakarta Sans';
  font-size: 1rem;
  font-weight: 600;
  line-height: 1.43rem;
  text-align: center;
`;

const StyledProbability = styled(Typography)`
  color: #000000de;
  font-family: 'Plus Jakarta Sans';
  font-size: 0.875rem;
  font-weight: 400;
  line-height: 1.25rem;
`;

const StyledError = styled(Typography)`
  color: #d32f2f;
  font-family: 'Plus Jakarta Sans';
  font-size: 0.875rem;
  font-weight: 400;
  line-height: 1.25rem;
`;

const NumberPoll = ({
  text,
  error = false,
  score = null,
  handleScore,
}: INumberPoll) => {
  const isMobile = useIsMobile();
  const hasError = score === null && error;

  return (
    <StyledNumberPollContainer
      as="fieldset"
      data-testid="number-poll-container"
    >
      <StyledTitle as="legend" data-testid="number-poll-title">
        {text}
      </StyledTitle>
      <Box
        display="flex"
        flexWrap="wrap"
        gap="0.25rem"
        justifyContent="center"
        maxWidth={isMobile ? '20.5rem' : '32.75rem'}
        role="radiogroup"
        aria-label="Calificación del 1 al 10"
      >
        {Array.from({ length: 11 }, (_, index) => (
          <StyledRoundedButton
            key={index}
            onClick={() => {
              handleScore(index);
            }}
            selected={score === index}
            aria-pressed={score === index}
            aria-label={`Selecciona ${index}`}
            data-testid={`number-poll-button-${index}`}
          >
            <StyledButtonNumber>{index}</StyledButtonNumber>
          </StyledRoundedButton>
        ))}
      </Box>
      <Box
        display="flex"
        justifyContent="space-between"
        width={isMobile ? '20.5rem' : '32.75rem'}
      >
        <StyledProbability data-testid="number-poll-low-label">
          {isMobile ? '0 - Poco probable' : 'Poco probable'}
        </StyledProbability>
        <StyledProbability data-testid="number-poll-high-label">
          {isMobile ? '10 - Muy probable' : 'Muy probable'}
        </StyledProbability>
      </Box>
      <Box minHeight="1.5rem">
        {hasError && (
          <StyledError role="alert" data-testid="number-poll-error">
            Selecciona una opción
          </StyledError>
        )}
      </Box>
    </StyledNumberPollContainer>
  );
};

export default NumberPoll;
