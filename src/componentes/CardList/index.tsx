import React, { ReactNode } from 'react';
import Valoraciones from '../Valoraciones';
import IconWithText from '../IconWithText';
import Typography from '../Typography';
import { Box, Divider, styled, useMediaQuery, useTheme } from '@mui/material';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import BookmarkBorderIcon from '@mui/icons-material/BookmarkBorder';
import WorkspacePremiumIcon from '@mui/icons-material/WorkspacePremium';
import Crown from '../Icon/Icons/Crown';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import NewReleasesOutlinedIcon from '@mui/icons-material/NewReleasesOutlined';
import {
  DateRangeOutlined,
  EventAvailableOutlined,
  EventRepeatOutlined,
  FavoriteOutlined,
} from '@mui/icons-material';
import Buttons from '../Button';
import BadgeAnuncio, { BadgeTypes } from '../BadgeAnuncio';

interface ICardList {
  image: ReactNode;
  title: string;
  subtitle: string;
  isGold?: boolean;
  isFeatured?: boolean;
  isPremium?: boolean;
  valoration?: number;
  priceWithDiscount?: number;
  price?: number;
  isFlexibleCancellation?: boolean;
  isFreeCancellation?: boolean;
  isNew?: boolean;
  quantityTypologies: number;
  capacity: number;
  guestsPerNight: number;
  openUrl: () => void;
  isFavorite?: boolean;
  setFavorite?: () => void;
  isSiro?: boolean;
  propertyType?: string;
}

const StyledCard = styled(Card)(
  ({ theme }) =>
    `
  display: flex;
  flex-direction: column;
  flex-direction: column;
  border: 1px solid rgba(0, 0, 0, 0.23);
  border-radius: 8px;
  box-shadow: none;
  height: 100%;
  height: 100%;
  width: fit-content;
  cursor: pointer;
  ${theme.breakpoints.up('md')} {
    flex-direction: row;
    height: 195px;
  }
  ${theme.breakpoints.up('md')} {
    flex-direction: row;
    height: 195px;
  }
`,
);

const StyledCardContentTitle = styled(CardContent)(
  ({ theme }) =>
    `
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 1rem;
  ${theme.breakpoints.up('md')} {
    min-width: 333px;
  }
`,
);

const StyledBoxValoration = styled(Box)`
  display: flex;
  align-items: center;
`;

const StyledCardContentPrice = styled(CardContent)(
  ({ theme }) =>
    `
  &:last-child{
    padding: 1rem;
  }
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 1rem;
  
  ${theme.breakpoints.up('md')} {
    min-width: 242px;
  }
`,
);

const StyledBoxPriceOut = styled(Box)`
  display: flex;
`;

const StyledTitleFirst = styled(Typography)`
  font-weight: 600;
  font-size: 1rem;
  line-height: 1.5rem;
  color: rgba(0, 0, 0, 0.87);
  margin-bottom: 0.25rem;
`;
const StyledTitleSecond = styled(Typography)`
  font-weight: 400;
  font-size: 0.875rem;
  letter-spacing: 0.011rem;
  color: rgba(0, 0, 0, 0.87);
`;
const StyledPriceOut = styled(Typography)`
  font-weight: 400;
  font-size: 0.875rem;
  letter-spacing: 0.011rem;
  color: rgba(0, 0, 0, 0.6);
`;
const StyledSpanPriceOut = styled(Typography)`
  font-weight: 400;
  font-size: 0.875rem;
  letter-spacing: 0.011rem;
  color: rgba(0, 0, 0, 0.6);
  text-decoration: line-through;
  margin-left: 0.3rem;
`;

const StyledPrice = styled(Typography)`
  font-weight: 700;
  font-size: 1.25rem;
  line-height: 1.563rem;
  color: rgba(0, 0, 0, 0.87);
  margin-bottom: 0.25rem;
`;

const StyledPerNight = styled(Typography)`
  font-weight: 400;
  font-size: 0.875rem;
  letter-spacing: 0.011rem;
  color: rgba(0, 0, 0, 0.87);
`;

const StyledIconWithText = styled(IconWithText)(
  ({ theme }) => `
  font-weight: 400;
  font-size: 0.775rem;
  letter-spacing: 0.019rem;
  color: #00acc1;
  ${theme.breakpoints.up('md')} {
    margin-left: 0.35rem;
  }
 ${theme.breakpoints.down(380)} {
    margin-left: 0.35rem;
  }
`,
);

const StyledIconWithTextNew = styled(IconWithText)`
  font-weight: 500;
  font-size: 0.875rem;
  color: #151515;
  margin-right: 0.3rem;
`;

const StyledTextAmountGuests = styled(Typography)`
  letter-spacing: 0.011rem;
`;

const StyledValoraciones = styled(Valoraciones)`
  font-weight: 700;
  margin-right: 5px;
  & p {
    margin: 0;
  }
`;

const StyledBoxTitles = styled(Box)`
  margin-bottom: 0.25rem;
`;

const StyledBookmarkBorderIcon = styled(BookmarkBorderIcon)`
  color: #00acc1;
`;

const StyledWorkspacePremiumIcon = styled(WorkspacePremiumIcon)`
  color: #fbc02d;
`;

const StyleIconWithTextBadge = styled(IconWithText)`
  background: #fafafa;
  border-radius: 0.25rem;
  padding-top: 0.25rem;
  padding-bottom: 0.25rem;
  padding-right: 0.5rem;
  padding-left: 0.4rem;
  color: rgba(0, 0, 0, 0.87);
  letter-spacing: 0.011px;
  font-weight: 400;
  font-size: 0.875rem;
  max-height: 20px;
`;

const StyledBoxFavorite = styled(Buttons)(
  ({ theme }) => `
  background: rgba(255, 255, 255, 0.8);
  border-radius: 4px;
  min-width: 28px;
  width: 28px;
  height: 28px;
  &:hover {
    background: linear-gradient(0deg, rgba(0, 0, 0, 0.2), rgba(0, 0, 0, 0.2)),
      rgba(255, 255, 255, 0.8);
  }
  &:focus > svg {
    color: ${theme.palette.primary.main};
  }
`,
);

const StyledBoxCancelation = styled(Box)(
  ({ theme }) => `
  justify-content: space-between;
  margin-top: 12px;
  width: 100%;
  flex-wrap: nowrap;
  ${theme.breakpoints.up('md')} {
    flex-direction: column-reverse;
    gap: 8px;
  }
 ${theme.breakpoints.down(380)} {
    flex-direction: column-reverse;
    gap: 8px;
  } 
  
`,
);

const StyledBoxMainContent = styled(Box)(
  ({ theme }) => `
  display: flex;
  flex-direction: row;
  ${theme.breakpoints.down('md')} {
    flex-direction: column;
  },
`,
);

const StyleBoxPrice = styled(Box)(
  ({ theme }) => `
  display: flex;
  flex-direction: row;
  column-gap: 4px;
  align-items: baseline;
  ${theme.breakpoints.up('md')} {
    flex-direction: column;
  }
  ${theme.breakpoints.down(340)} {
    flex-direction: column;
  }
`,
);
export default function CardList({
  image,
  title,
  subtitle,
  isGold,
  isFeatured,
  isPremium,
  valoration,
  priceWithDiscount,
  price,
  isFlexibleCancellation,
  isFreeCancellation,
  quantityTypologies,
  capacity,
  guestsPerNight,
  isNew,
  openUrl,
  isFavorite,
  setFavorite,
  isSiro,
  propertyType,
}: ICardList) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const priceFormatted = price
    ? new Intl.NumberFormat('es-ES').format(price).replace(',', '.')
    : undefined;
  const priceWithDiscountFormatted = priceWithDiscount
    ? new Intl.NumberFormat('es-ES').format(priceWithDiscount).replace(',', '.')
    : undefined;
  const propertyText =
    quantityTypologies > 1 ? `${propertyType}s` : propertyType;
  return (
    <StyledCard>
      <Box position="relative" maxWidth={isMobile ? '100%' : '254.8px'}>
        <Box
          display="flex"
          width="100%"
          height="100%"
          onClick={openUrl}
          position="relative"
          top="0"
        >
          {image}
        </Box>
        <Box
          display="flex"
          position="absolute"
          top="0"
          width="94%"
          justifyContent="space-between"
          padding="8px"
        >
          <Box id="isStatus">
            {isFeatured ? (
              <StyleIconWithTextBadge
                children="Destacado"
                icon={<StyledBookmarkBorderIcon fontSize="small" />}
                anchor="left"
              />
            ) : null}
            {isGold ? (
              <StyleIconWithTextBadge
                children="Gold"
                icon={<StyledWorkspacePremiumIcon fontSize="small" />}
                anchor="left"
              />
            ) : null}
            {isPremium ? (
              <StyleIconWithTextBadge
                children="Premium"
                icon={<Crown width={20} height={25} color="#EC5A5A" />}
                anchor="left"
              />
            ) : null}
          </Box>
          <StyledBoxFavorite onClick={setFavorite}>
            {isFavorite ? (
              <FavoriteOutlined fontSize="small" color={'primary'} />
            ) : (
              <FavoriteBorderIcon
                fontSize="small"
                htmlColor="rgba(0, 0, 0, 0.8)"
              />
            )}
          </StyledBoxFavorite>
        </Box>
      </Box>
      <StyledBoxMainContent onClick={openUrl}>
        <StyledCardContentTitle>
          <StyledBoxTitles>
            <StyledTitleFirst variant="subtitle1">{title}</StyledTitleFirst>
            <StyledTitleSecond variant="body2">{subtitle}</StyledTitleSecond>
          </StyledBoxTitles>

          <StyledBoxValoration>
            {isNew ? (
              <StyledIconWithTextNew
                children="Nuevo"
                icon={<NewReleasesOutlinedIcon color="secondary" />}
                anchor="left"
              />
            ) : null}
            {valoration && !isNew ? (
              <StyledValoraciones
                average={valoration}
                anchor="valoracionPromedio"
                children={0}
              />
            ) : null}

            <StyledTextAmountGuests variant="body2">
              • {propertyType ? propertyText : ''} hasta {capacity} personas
            </StyledTextAmountGuests>
          </StyledBoxValoration>
        </StyledCardContentTitle>
        <Divider orientation={isMobile ? 'horizontal' : 'vertical'} />
        <StyledCardContentPrice>
          <Box marginLeft={isMobile ? '0' : '0.35rem'}>
            {quantityTypologies ? (
              <StyledBoxPriceOut>
                {quantityTypologies > 1 ? (
                  <StyledPriceOut variant="body2"> Desde </StyledPriceOut>
                ) : null}
                {priceWithDiscount ? (
                  <StyledSpanPriceOut>
                    ${priceWithDiscountFormatted}
                  </StyledSpanPriceOut>
                ) : null}
              </StyledBoxPriceOut>
            ) : null}

            <StyleBoxPrice>
              <StyledPrice variant="body2">
                {price ? `$ ${priceFormatted}` : 'Precio a consultar'}
              </StyledPrice>
              {price ? (
                <StyledPerNight variant="body2">
                  por noche, {guestsPerNight} personas
                </StyledPerNight>
              ) : null}
            </StyleBoxPrice>
          </Box>

          <StyledBoxCancelation display="flex">
            {isFlexibleCancellation ? (
              <StyledIconWithText
                children="Cancelación flexible"
                icon={<EventRepeatOutlined />}
                anchor="left"
              />
            ) : null}
            {isFreeCancellation ? (
              <StyledIconWithText
                children="Cancelación gratuita"
                icon={<DateRangeOutlined />}
                anchor="left"
              />
            ) : null}
            {isSiro ? (
              <BadgeAnuncio
                badge={BadgeTypes.onlineBooking}
                text={[
                  <Typography color={'primary'} fontSize={'0.775rem'}>
                    Reserva online
                  </Typography>,
                ]}
                background={true}
              />
            ) : null}
          </StyledBoxCancelation>
        </StyledCardContentPrice>
      </StyledBoxMainContent>
    </StyledCard>
  );
}
