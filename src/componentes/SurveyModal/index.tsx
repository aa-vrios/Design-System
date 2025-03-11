import React from 'react';
import {
  Box,
  Button,
  IconButton,
  styled,
  TextField,
  Typography,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import {
  SentimentDissatisfiedOutlined,
  SentimentNeutralOutlined,
  SentimentSatisfiedOutlined,
  SentimentVeryDissatisfiedOutlined,
  SentimentVerySatisfiedOutlined,
} from '@mui/icons-material';
import useIsMobile from '../../hooks/useIsMobile';

export interface ISurveyModal {
  selected: number;
  onError: boolean;
  nextScreen: boolean;
  messageValue: string;
  finish: boolean;
  title: string;
  buttonText: string;
  handleSelect: (score: number) => void;
  onNext: () => void;
  handleFinish: () => Promise<void>;
  handleChange: (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => void;
  handleClose: (onFinish?: boolean) => void;
}

const StyledContainer = styled(Box)`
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

const SurveyModal = ({
  selected,
  onError,
  nextScreen,
  messageValue,
  finish,
  title,
  buttonText,
  handleSelect,
  onNext,
  handleFinish,
  handleChange,
  handleClose,
}: ISurveyModal) => {
  const isMobile = useIsMobile();

  if (finish)
    return (
      <StyledContainer width={isMobile ? 'calc(100vw - 2rem)' : '20.5rem'}>
        <Box display="flex" justifyContent="space-between" alignItems="center">
          <Box>
            <Typography
              fontWeight={600}
              fontSize="1rem"
              fontFamily="Plus Jakarta Sans"
            >
              ¡Gracias por tu respuesta!
            </Typography>
          </Box>
          <Box>
            <IconButton onClick={() => handleClose(true)} aria-label="close">
              <CloseIcon />
            </IconButton>
          </Box>
        </Box>
      </StyledContainer>
    );

  return (
    <StyledContainer
      width={isMobile ? 'calc(100vw - 2rem)' : '20.5rem'}
      maxWidth={isMobile ? '26rem' : 'none'}
      aria-hidden="true"
    >
      <Box display="flex" justifyContent="space-between" alignItems="center">
        <Box width="100%" maxWidth="15.75rem">
          <Typography
            fontWeight={600}
            fontSize="1rem"
            fontFamily="Plus Jakarta Sans"
          >
            {title}
          </Typography>
        </Box>
        <Box>
          <IconButton
            sx={{ marginBottom: !nextScreen ? '2rem' : 0 }}
            onClick={() => handleClose()}
            aria-label="close"
          >
            <CloseIcon />
          </IconButton>
        </Box>
      </Box>
      <Box display="flex" justifyContent="space-around" gap="1rem">
        {nextScreen ? (
          <Box width="100%" marginTop="1rem">
            <TextField
              fullWidth
              id="outlined-multiline-static"
              label="Mensaje"
              multiline
              rows={3}
              onChange={handleChange}
              value={messageValue}
            />
          </Box>
        ) : (
          icons.map(({ Component, score }, index) => (
            <Box
              key={index}
              marginTop="2.25rem"
              onClick={() => handleSelect(score)}
              sx={{
                cursor: 'pointer',
                color: selected === score ? '#00ACC1' : '#0000008A',
              }}
              data-testid="icon-button"
            >
              <Component sx={{ fontSize: '1.875rem' }} />
            </Box>
          ))
        )}
      </Box>
      {!nextScreen && (
        <Box marginTop={isMobile ? '1.25rem' : '0.25rem'}>
          <Typography
            sx={{
              color: onError && !selected ? '#d32f2f' : '#00000061',
              marginTop: '0.75rem',
            }}
            fontFamily="Plus Jakarta Sans"
          >
            {selected ? (
              <>
                Tu respuesta:
                <span style={{ fontWeight: 500, color: '#000000DE' }}>
                  {' '}
                  {icons.find((icon) => icon.score === selected)?.label}
                </span>
              </>
            ) : (
              'Seleccioná una opción'
            )}
          </Typography>
        </Box>
      )}
      {isMobile ? (
        <Box
          display="flex"
          justifyContent="flex-end"
          marginTop={nextScreen ? '1.25rem' : '1.5rem'}
        >
          <Button
            size="small"
            variant="contained"
            onClick={nextScreen ? handleFinish : onNext}
            sx={{
              backgroundColor: '#00ACC1',
              ':hover': { backgroundColor: '#00ACC1' },
            }}
          >
            <Typography
              fontWeight={600}
              fontSize="0.813rem"
              textTransform="capitalize"
              fontFamily="Plus Jakarta Sans"
              color="#FFFFFF"
            >
              {buttonText}
            </Typography>
          </Button>
        </Box>
      ) : (
        <Box
          display="flex"
          justifyContent="flex-end"
          marginTop={nextScreen ? '1.25rem' : '1rem'}
        >
          <Button
            size="small"
            variant="contained"
            onClick={nextScreen ? handleFinish : onNext}
            sx={{
              backgroundColor: '#00ACC1',
              ':hover': { backgroundColor: '#00ACC1' },
            }}
          >
            <Typography
              fontWeight={600}
              fontSize="0.813rem"
              textTransform="capitalize"
              fontFamily="Plus Jakarta Sans"
              color="#FFFFFF"
            >
              {buttonText}
            </Typography>
          </Button>
        </Box>
      )}
    </StyledContainer>
  );
};

export default SurveyModal;
