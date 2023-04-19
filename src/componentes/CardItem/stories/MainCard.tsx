import { IconWithText, Typography, Valoraciones } from '../../../index';
import { NewReleasesOutlined } from '@mui/icons-material';
import { Box, styled } from '@mui/material';
import React from 'react';

export interface IMainCard {
  title: string;
  subtitle: string;
  isNew: boolean;
  valoration: number;
  capacity: number;
  propertyType: string;
}

const StyledCardContentTitle = styled(Box)(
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

const StyledBoxMainContent = styled(Box)(
  ({ theme }) => `
      display: flex;
      flex-direction: row;
      ${theme.breakpoints.down('lg')} {
        flex-direction: column;
        width: 333px;
      },
  
    `,
);

const Main = ({
  title,
  subtitle,
  isNew,
  valoration,
  capacity,
  propertyType,
}: IMainCard) => (
  <StyledBoxMainContent>
    <StyledCardContentTitle>
      <StyledBoxTitles>
        <StyledTitleFirst variant="subtitle1">{title}</StyledTitleFirst>
        <StyledTitleSecond variant="body2">{subtitle}</StyledTitleSecond>
      </StyledBoxTitles>

      <StyledBoxValoration>
        {!!isNew && (
          <StyledIconWithTextNew
            children="Nuevo"
            icon={<NewReleasesOutlined color="secondary" />}
            anchor="left"
          />
        )}
        {valoration && !isNew ? (
          <StyledValoraciones
            average={valoration}
            anchor="valoracionPromedio"
            children={0}
          />
        ) : null}
        <StyledTextAmountGuests variant="body2">
          • {propertyType || ''} hasta {capacity} personas
        </StyledTextAmountGuests>
      </StyledBoxValoration>
    </StyledCardContentTitle>
  </StyledBoxMainContent>
);
export default Main;
