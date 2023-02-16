import React, { ReactElement } from 'react';
import Valoraciones from '../Valoraciones';
import IconWithText from '../IconWithText';
import Typography from '../Typography';
import {
  Box,
  Divider,
  IconButton,
  styled,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import DateRangeIcon from '@mui/icons-material/DateRange';
import BookmarkBorderIcon from '@mui/icons-material/BookmarkBorder';
import WorkspacePremiumIcon from '@mui/icons-material/WorkspacePremium';
import Crown from '../Icon/Icons/Crown';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import NewReleasesOutlinedIcon from '@mui/icons-material/NewReleasesOutlined';

const StyledCard = styled(Card)(
  ({ theme }) => `
  display: flex;
  border: 1px solid rgba(0, 0, 0, 0.23);
  border-radius: 8px;
  box-shadow: none;
  height: 194px;
  width: fit-content;
  max-width: fit-content;
  flex-direction: row;
  ${theme.breakpoints.down('sm')} {
    height: auto;
    width: auto;
    max-width: 327px;
    flex-direction: column;
  },
`,
);

const StyledCardContentTitle = styled(CardContent)(
  ({ theme }) => `
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding-bottom: 0px;
  width: 309px;
  margin-bottom: 1rem;
  ${theme.breakpoints.down('sm')} {
    width: auto;
  },
`,
);

const StyledBoxValoration = styled(Box)`
  display: flex;
  align-items: center;
`;

const StyledCardContentPrice = styled(CardContent)(
  ({ theme }) => `
  width: 204px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding-bottom: 1rem !important;
  ${theme.breakpoints.down('sm')} {
    width: auto;
  },
`,
);

const StyledBoxPriceOut = styled(Box)`
  display: flex;
  gap: 0.25rem;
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
  margin-bottom: 0.25rem;
`;
const StyledSpanPriceOut = styled(Typography)`
  font-weight: 400;
  font-size: 0.875rem;
  letter-spacing: 0.011rem;
  color: rgba(0, 0, 0, 0.6);
  margin-bottom: 0.25rem;
  text-decoration: line-through;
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

const StyledIconWithText = styled(IconWithText)`
  font-weight: 400;
  font-size: 0.775rem;
  letter-spacing: 0.019rem;
  color: #00acc1;
`;

const StyledIconWithTextNew = styled(IconWithText)`
  font-weight: 500;
  font-size: 0.875rem;
  color: #151515;
  margin-right: 0.3rem;
`;

const StyledTextAmountGuests = styled(Typography)`
  font-weight: 400;
  font-size: 0.875rem;
  letter-spacing: 0.011rem;
  color: rgba(0, 0, 0, 0.87);
`;

const StyledValoraciones = styled(Valoraciones)`
  font-weight: 700;
  margin-right: 5px;
  p {
    margin: 0;
  }
`;

const StyledBoxTitles = styled(Box)`
  margin-bottom: 0.5rem;
`;

const StyledBookmarkBorderIcon = styled(BookmarkBorderIcon)`
  color: #00acc1;
`;

const StyledWorkspacePremiumIcon = styled(WorkspacePremiumIcon)`
  color: #fbc02d;
`;

const StyledFavoriteBorderIcon = styled(FavoriteBorderIcon)`
  color: rgba(0, 0, 0, 0.87);
`;

const StyleIconWithTextBadge = styled(IconWithText)`
  position: absolute;
  background: #fafafa;
  border-radius: 0.25rem;
  top: 0.489rem;
  left: 0.489rem;
  padding-top: 0.25rem;
  padding-bottom: 0.25rem;
  padding-right: 0.5rem;
  padding-left: 0.4rem;
  color: rgba(0, 0, 0, 0.87);
  letter-spacing: 0.011px;
  font-weight: 400;
  font-size: 0.875rem;
`;

const StyledBoxFavorite = styled(Box)`
  position: absolute;
  right: 0.489rem;
  top: 0.489rem;
  background: rgba(255, 255, 255, 0.8);
  border-radius: 4px;
`;

const StyledBoxCancelation = styled(Box)(
  ({ theme }) => `
  margin-top: 0px;
  ${theme.breakpoints.down('sm')} {
    margin-top: 0.15rem;
  },
`,
);

const StyledBoxMainContent = styled(Box)(
  ({ theme }) => `
  display: flex;
  flex-direction: row;
  ${theme.breakpoints.down('sm')} {
    flex-direction: column;
  },
`,
);

const StyleBoxPrice = styled(Box)(
  ({ theme }) => `
  ${theme.breakpoints.down('sm')} {
    gap: 0.25rem;
    display: flex;
    align-items: baseline;
  },
`,
);

interface ICardList {
  image: ReactElement;
  title: string;
  subtitle: string;
  isGold?: boolean;
  isFeatured?: boolean;
  isPremium?: boolean;
  valoration?: number;
  priceWithDiscount?: number;
  price?: number;
  flexibleCancellation?: boolean;
  isNew?: boolean;
  quantityTypologies: number;
  capacity: number;
  guestsPerNight: number;
  url: string;
}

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
  flexibleCancellation,
  quantityTypologies,
  capacity,
  guestsPerNight,
  isNew,
  url,
}: ICardList) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const handleOpenAnuncio = () => {
    window.open(url);
  };
  return (
    <StyledCard>
      <Box position="relative">
        <Box onClick={handleOpenAnuncio}>{image}</Box>
        <Box>
          <Box>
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
          <StyledBoxFavorite>
            <IconButton>
              <StyledFavoriteBorderIcon fontSize="small" />
            </IconButton>
          </StyledBoxFavorite>
        </Box>
      </Box>
      <StyledBoxMainContent onClick={handleOpenAnuncio}>
        <StyledCardContentTitle>
          <StyledBoxTitles>
            <StyledTitleFirst variant="subtitle1">{title}</StyledTitleFirst>
            <StyledTitleSecond variant="body2">{subtitle}</StyledTitleSecond>
          </StyledBoxTitles>

          <StyledBoxValoration>
            {isNew ? (
              <StyledIconWithTextNew
                children="Nuevo"
                icon={<NewReleasesOutlinedIcon color="warning" />}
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
              • Capacidad {capacity} personas
            </StyledTextAmountGuests>
          </StyledBoxValoration>
        </StyledCardContentTitle>
        <Box>
          <Divider orientation={isMobile ? 'horizontal' : 'vertical'} />
        </Box>
        <StyledCardContentPrice>
          <Box>
            {quantityTypologies > 0 ? (
              <StyledBoxPriceOut>
                {quantityTypologies > 1 ? (
                  <StyledPriceOut variant="body2"> Desde </StyledPriceOut>
                ) : null}
                {priceWithDiscount ? (
                  <StyledSpanPriceOut>${priceWithDiscount}</StyledSpanPriceOut>
                ) : null}
              </StyledBoxPriceOut>
            ) : null}

            <StyleBoxPrice>
              <StyledPrice variant="body2">
                {price ? `$ ${price}` : 'Consultar precio'}
              </StyledPrice>
              {price ? (
                <StyledPerNight variant="body2">
                  por noche, {guestsPerNight} personas
                </StyledPerNight>
              ) : null}
            </StyleBoxPrice>
          </Box>

          <StyledBoxCancelation>
            {flexibleCancellation ? (
              <StyledIconWithText
                children="Cancelación gratuita"
                icon={<DateRangeIcon />}
                anchor="left"
              />
            ) : null}
          </StyledBoxCancelation>
        </StyledCardContentPrice>
      </StyledBoxMainContent>
    </StyledCard>
  );
}
