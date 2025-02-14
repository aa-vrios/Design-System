import React from 'react';
import { Box, styled, TextField, Typography } from '@mui/material';
import FeedbackAdIcon from './FeedbackAdIcon';

const StyledParagraph = styled(Typography)`
  font-family: 'Plus Jakarta Sans';
  font-size: 0.875rem;
`;

const FeedbackAdContent = ({
  nextScreen,
  icons,
  selected,
  messageValue,
  handleSelect,
  handleChange,
  onError,
}: {
  nextScreen: boolean;
  icons: { Component: React.ElementType; score: number; label: string }[];
  selected: number | null;
  messageValue: string;
  handleSelect: (score: number) => void;
  handleChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  onError: boolean;
}) => {
  return (
    <Box width="100%">
      {nextScreen ? (
        <Box marginTop="1rem">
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
        <>
          <Box display="flex" gap="1rem" justifyContent="space-around">
            {icons.map(({ Component, score }, index) => (
            <FeedbackAdIcon
              key={index}
              testid={`select-icon-${index}`}
              Component={Component}
              score={score}
              selected={selected}
              handleSelect={handleSelect}
            />
          ))}
          </Box>

          <Box marginTop={'0.5rem'}>
            <StyledParagraph
              sx={{ color: onError && !selected ? '#d32f2f' : '#00000061' }}
            >
              {selected ? (
                <span>
                  Tu respuesta:
                  <span style={{ fontWeight: 500, color: '#000000DE' }}>
                    {' '}
                    {icons.find((icon) => icon.score === selected)?.label}
                  </span>
                </span>
              ) : (
                'Seleccioná una opción'
              )}
            </StyledParagraph>
          </Box>
        </>
      )}
    </Box>
  );
};

export default FeedbackAdContent;
