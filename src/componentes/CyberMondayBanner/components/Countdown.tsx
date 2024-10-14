import React, { useEffect, useState } from 'react';
import { Box, styled, useMediaQuery, useTheme } from '@mui/material';
import { getBannerStyles } from '../../../utils/getBannerStyles';
// eslint-disable-next-line @typescript-eslint/ban-ts-comment
//@ts-ignore
import CyberMondayLogo from '../../../images/cybermonday.svg';
import useCountdown from './useCountdown';

interface CountdownProps {
  targetDate: Date;
  mode: 'default' | 'urgent';
}

const StyledContainer = styled(Box)`
  position: relative;
  height: 100%;
  width: 100%;
`;
const CountdownContainer = styled(Box)(
  ({ theme }) => `
    font-family: 'Plus Jakarta Sans', sans-serif;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.25rem;
    height: 100%;
    min-width: 21.25rem;
    border-radius: 0.5rem 0 0 0.5rem;
    ${theme.breakpoints.down('sm')} {
      border-radius: 0.5rem;
      padding: 0.5rem 1rem 0.8rem 0;
      margin: 0.5rem;
      justify-content: flex-end;
      gap: 0;
    }
`,
);
const StyledColumn = styled(Box)`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
`;
const StyledNumber = styled(Box)(
  ({ theme }) => `
    display: inline-block;
    font-weight: 600;
    font-size: 2.125rem;
    text-align: center;
    min-width: 3rem;
    ${theme.breakpoints.down('sm')} {
        font-size: 1.5rem;
    }
`,
);
const StyledDots = styled(Box)(
  ({ theme }) => `
    display: inline-block;
    font-size: 2.125rem;
    font-weight: 600;
    position: relative;
    top: -0.625rem;
    ${theme.breakpoints.down('sm')} {
        font-size: 1.25rem;
        top: -0.5rem;
    }
`,
);
const StyledText = styled(Box)`
  font-size: 0.75rem;
  font-weight: 400;
`;
const StyledImg = styled('img')(`
    position: absolute;
    top: -0.7rem;
    left: -0.5rem;
`);

const Countdown: React.FC<CountdownProps> = ({ targetDate, mode }) => {
  const timeLeft = useCountdown(targetDate);
  const { countdownInherited, countdownColor, countdownBg } = getBannerStyles(mode);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  return (
    <StyledContainer sx={{ backgroundColor: !isMobile ? countdownInherited : 'none', color: countdownColor }}>
        { isMobile && <StyledImg src={CyberMondayLogo} alt="cybermonday" /> }
        <CountdownContainer sx={{ backgroundColor: countdownBg }}>
            <StyledColumn>
                <StyledNumber>{timeLeft.days}</StyledNumber>
                <StyledText>Días</StyledText>
            </StyledColumn>
            <StyledColumn>
                <StyledNumber>{timeLeft.hours}</StyledNumber>
                <StyledText>Hs</StyledText>
            </StyledColumn>
            <StyledDots>:</StyledDots>
            <StyledColumn>
                <StyledNumber>{timeLeft.minutes}</StyledNumber>
                <StyledText>Min</StyledText>
            </StyledColumn>
            <StyledDots>:</StyledDots>
            <StyledColumn>
                <StyledNumber>{timeLeft.seconds}</StyledNumber>
                <StyledText>Seg</StyledText>
            </StyledColumn>
        </CountdownContainer>
    </StyledContainer>
  );
};

export default Countdown;
