import React, { useMemo } from 'react';
import Typography from '../../Typography';
import BadgeAnuncio, { BadgeTypes } from '../../BadgeAnuncio';
import IconWithText from '../../IconWithText';
import { DateRangeOutlined, EventRepeatOutlined } from '@mui/icons-material';
import { Box, styled, useMediaQuery, useTheme } from '@mui/material';

export interface IFooterCard {
  priceWithDiscount?: number;
  price?: number;
  isSiro?: boolean;
  isFlexibleCancellation?: boolean;
  isFreeCancellation?: boolean;
  quantityTypologies: number;
  guestsPerNight: number;
}

const StyledCardContentPrice = styled(Box)(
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
      width: 191px;
    
    }
  `,
);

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
export const formatPriceToArs = (price: number): string => {
  const priceFormatted = new Intl.NumberFormat('es-ES')
    .format(price)
    .replace(',', '.');
  return `$ ${priceFormatted}`;
};

const CardFooter = ({
  quantityTypologies,
  priceWithDiscount,
  price,
  guestsPerNight,
  isFlexibleCancellation,
  isFreeCancellation,
  isSiro,
}: IFooterCard) => {
  const theme = useTheme();

  const isMobile = useMediaQuery(theme.breakpoints.down('lg'));

  const priceWithDiscountFormatted = useMemo(() => {
    if (!priceWithDiscount) return '';
    return formatPriceToArs(priceWithDiscount);
  }, [priceWithDiscount]);

  const priceFormatted = useMemo(() => {
    if (!price) return '';
    return formatPriceToArs(price);
  }, [price]);

  return (
    <StyledCardContentPrice>
      <Box marginLeft={isMobile ? '0' : '0.35rem'}>
        {!!quantityTypologies && (
          <Box display="flex">
            {quantityTypologies > 1 && (
              <StyledPriceOut variant="body2"> Desde </StyledPriceOut>
            )}
            {!!priceWithDiscount && (
              <StyledSpanPriceOut>
                {priceWithDiscountFormatted}
              </StyledSpanPriceOut>
            )}
          </Box>
        )}

        <StyleBoxPrice>
          <StyledPrice variant="body2">
            {price ? `${priceFormatted}` : 'Precio a consultar'}
          </StyledPrice>
          {!!price && (
            <StyledPerNight variant="body2">
              por noche, {guestsPerNight} personas
            </StyledPerNight>
          )}
        </StyleBoxPrice>
      </Box>

      <StyledBoxCancelation display="flex">
        {!!isFlexibleCancellation && (
          <StyledIconWithText
            children="Cancelación flexible"
            icon={<EventRepeatOutlined />}
            anchor="left"
          />
        )}
        {!!isFreeCancellation && (
          <StyledIconWithText
            children="Cancelación gratuita"
            icon={<DateRangeOutlined />}
            anchor="left"
          />
        )}
        {!!isSiro && (
          <BadgeAnuncio
            badge={BadgeTypes.onlineBooking}
            text={[
              <Typography color="primary" fontSize="0.775rem">
                Reserva online
              </Typography>,
            ]}
            background
          />
        )}
      </StyledBoxCancelation>
    </StyledCardContentPrice>
  );
};

export default CardFooter;
