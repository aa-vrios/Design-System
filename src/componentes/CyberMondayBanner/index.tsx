import React from 'react';
import {
  Box,
  Button,
  IconButton,
  styled,
  Typography,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';

import CyberMondayLogo from './components/CyberMondayLogo';
import Countdown from './components/Countdown';
import { getBannerStyles } from '../../utils/getBannerStyles';

interface CyberMondayBannerProps {
  mode: 'default' | 'urgent';
  title: string;
  subtitle: string;
  date: Date;
  subtitleCta?: string;
  cta: string;
  handleClose: () => void;
  handleCta: () => void;
}

const StyledContainer = styled(Box)(
  ({ theme }) => `
    font-family: 'Plus Jakarta Sans';
    display: flex;
    flex-direction: row;
    align-items: center;
    gap: 1rem;
    justify-content: flex-start;
    padding: 0.5rem 2rem;
    min-height: 8.125rem;
    ${theme.breakpoints.down('sm')} {
        flex-direction: column;
        justify-content: center;
        padding: 1rem;
        width: 100%
    }
`,
);
const StyledTitle = styled(Typography)(`
  font-size: 1.25rem;
  font-weight: 700;
`);
const StyledSubtitle = styled(Typography)(`
  font-size: 0.875rem;
  font-weight: 400;
`);
const StyledButton = styled(Button)(`
  font-family: 'Plus Jakarta Sans';
  text-transform: none;
  color: rgba(0, 0, 0, 0.9);
  box-shadow: 0px 2px 1px 0px rgba(0,0,0,0.2);
  min-width: 15rem;
  min-height: 2.625rem;
  &:hover {
    background-color: #FDD835;
  }
`);
const StyledCountContainer = styled(Box)(`
  display: flex;
  width: 100%;
`);
const StyledClose = styled(IconButton)(
  ({ theme }) => `
  position: absolute;
  top: 0;
  right: 0;
  z-index: 1;
  ${theme.breakpoints.down('sm')} {
    right: -2rem;  
  }
`,
);

const CyberMondayBanner: React.FC<CyberMondayBannerProps> = ({
  mode,
  title,
  subtitle,
  date,
  subtitleCta,
  cta,
  handleClose,
  handleCta,
}) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const { textColor, colorBg, ctaColor, ctaBg } = getBannerStyles(mode);

  return (
    <>
      {isMobile ? (
        <Box sx={{ position: 'relative' }}>
          <StyledContainer sx={{ background: colorBg, color: textColor }}>
            <StyledClose data-testid="close-button" onClick={handleClose}>
              <CloseIcon sx={{ fill: textColor, opacity: 0.5 }} />
            </StyledClose>
            <Box sx={{ maxWidth: '36.8rem' }}>
              <StyledTitle>{title}</StyledTitle>
              <StyledSubtitle>{subtitle}</StyledSubtitle>
            </Box>
            <StyledCountContainer>
              <Countdown targetDate={date} mode={mode} />
            </StyledCountContainer>
            <Box textAlign={'center'}>
              <StyledSubtitle sx={{ textWrap: 'nowrap' }}>
                {subtitleCta}
              </StyledSubtitle>
              <StyledButton
                sx={{ background: ctaBg, color: ctaColor }}
                onClick={handleCta}
              >
                {cta}
              </StyledButton>
            </Box>
          </StyledContainer>
        </Box>
      ) : (
        <Box
          sx={{ display: 'flex', width: 'fit-content', position: 'relative' }}
        >
          <StyledContainer sx={{ background: colorBg, color: textColor }}>
            <StyledClose data-testid="close-button" onClick={handleClose}>
              <CloseIcon sx={{ fill: textColor, opacity: 0.5 }} />
            </StyledClose>
            <Box>
              <CyberMondayLogo />
            </Box>
            <Box sx={{ maxWidth: '36.8rem' }}>
              <StyledTitle>{title}</StyledTitle>
              <StyledSubtitle>{subtitle}</StyledSubtitle>
            </Box>
            <Box textAlign={'right'}>
              <StyledSubtitle sx={{ textWrap: 'nowrap' }}>
                {subtitleCta}
              </StyledSubtitle>
              <StyledButton
                sx={{
                  background: ctaBg,
                  color: ctaColor,
                  marginTop: subtitleCta ? '0.5rem' : '0',
                }}
                onClick={handleCta}
              >
                {cta}
              </StyledButton>
            </Box>
          </StyledContainer>
          <Box>
            <Countdown targetDate={date} mode={mode} />
          </Box>
        </Box>
      )}
    </>
  );
};

export default CyberMondayBanner;
