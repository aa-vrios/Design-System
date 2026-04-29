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

import Countdown from './components/Countdown';
import { getBannerStyles } from '../../utils/getBannerStyles';

interface CyberMondayBannerProps {
  mode: 'default' | 'urgent';
  title: string;
  subtitle: string;
  date: Date;
  subtitleCta?: string;
  cta?: string;
  imageSrc?: string;
  handleClose: () => void;
  handleCta?: () => void;
  htmlAttributes?: React.ComponentPropsWithoutRef<typeof Button>;
}

const StyledContainer = styled(Box)(
  ({ theme }) => `
    font-family: 'Plus Jakarta Sans';
    display: flex;
    flex-direction: row;
    align-items: center;
    gap: 1rem;
    justify-content: space-between;
    padding: 0.5rem 2rem;
    height: 8.125rem;
    width: fill-available;
    overflow: hidden;
    ${theme.breakpoints.down('sm')} {
        flex-direction: column;
        justify-content: center;
        padding: 1rem;
        height: 16.6rem;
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
  min-width: 10rem;
  width: 100%;
  min-height: 2.625rem;
  &:hover {
    background-color: #FDD835;
  }
`);
const StyledCountContainer = styled(Box)(`
  display: flex;
  width: 100%;
`);
const ButtonContainer = styled(Box)(`
  display: flex;
  flex-direction: column;
  align-items: end;
  max-width: 16rem;
  text-align: right;
`);
const StyledClose = styled(IconButton)(`
  position: absolute;
  top: 0;
  right: 0;
  z-index: 1;
`);

const CyberMondayBanner: React.FC<CyberMondayBannerProps> = ({
  mode,
  title,
  subtitle,
  date,
  subtitleCta,
  cta,
  imageSrc,
  handleClose,
  handleCta,
  htmlAttributes = {},
}) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const { textColor, colorBg, ctaColor, ctaBg } = getBannerStyles(mode);

  return (
    <>
      {isMobile ? (
        <Box sx={{ position: 'relative' }}>
          <StyledContainer sx={{ background: colorBg, color: textColor }}>
            <Box sx={{ maxWidth: '19rem' }}>
              <StyledClose data-testid="close-button" onClick={handleClose}>
                <CloseIcon sx={{ fill: textColor, opacity: 0.5 }} />
              </StyledClose>
              <Box sx={{ maxWidth: '36.8rem' }}>
                <StyledTitle>{title}</StyledTitle>
                <StyledSubtitle>{subtitle}</StyledSubtitle>
              </Box>
              <StyledCountContainer>
                <Countdown targetDate={date} mode={mode} imageSrc={imageSrc} />
              </StyledCountContainer>
              <Box textAlign={'center'}>
                <StyledSubtitle sx={{ textWrap: 'nowrap' }}>
                  {subtitleCta}
                </StyledSubtitle>
                {cta && handleCta && (
                  <StyledButton
                    sx={{ background: ctaBg, color: ctaColor }}
                    onClick={handleCta}
                    {...htmlAttributes}
                  >
                    {cta}
                  </StyledButton>
                )}
              </Box>
            </Box>
          </StyledContainer>
        </Box>
      ) : (
        <Box sx={{ display: 'flex', position: 'relative' }}>
          <StyledContainer sx={{ background: colorBg, color: textColor }}>
            <StyledClose data-testid="close-button" onClick={handleClose}>
              <CloseIcon sx={{ fill: textColor, opacity: 0.5 }} />
            </StyledClose>
            {imageSrc && (
              <img
                src={imageSrc}
                alt="Flash Sale"
                style={{
                  width: '150px',
                  height: '110px',
                  objectFit: 'contain',
                }}
              />
            )}
            <Box sx={{ maxWidth: '36.8rem' }}>
              <StyledTitle>{title}</StyledTitle>
              <StyledSubtitle>{subtitle}</StyledSubtitle>
            </Box>
            <ButtonContainer>
              <StyledSubtitle>{subtitleCta}</StyledSubtitle>
              {cta && handleCta && (
                <Box sx={{ maxWidth: '15rem', width: 'fill-available' }}>
                  <StyledButton
                    sx={{
                      background: ctaBg,
                      color: ctaColor,
                      marginTop: subtitleCta ? '0.5rem' : '0',
                    }}
                    onClick={handleCta}
                    {...htmlAttributes}
                  >
                    {cta}
                  </StyledButton>
                </Box>
              )}
            </ButtonContainer>
          </StyledContainer>
          <Box sx={{ maxWidth: '21.25rem', width: 'fill-available' }}>
            <Countdown targetDate={date} mode={mode} imageSrc={imageSrc} />
          </Box>
        </Box>
      )}
    </>
  );
};

export default CyberMondayBanner;
