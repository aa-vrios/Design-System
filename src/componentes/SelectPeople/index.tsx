import React from 'react';
import Grid from '../Grid';
import Divider from '../Divider';
import { useMediaQuery, useTheme } from '@mui/material';
import CardHeader from '@mui/material/CardHeader';
import IconButton from '@mui/material/IconButton';
import {
  StyledCard,
  StyledCardContent,
  StyledCardActions,
  StyledDiv,
  StyledDividerFooter,
  StyledTypographyHeader,
  StyledTypographyCategory,
  StyledTypographyDescription,
  StyledTypographyCount,
  StyledTypographyFooter,
  StyledCloseIcon,
  StyledIconLabelButtons,
  StyledButtonApply,
  StyledRemoveCircleOutlineOutlinedIcon,
  StyledAddCircleOutlineOutlinedIcon,
  StyledContentMobile,
  StyledCheckbox,
  StyledHelperText,
} from './styles';
import { ISelectPeople } from './interfaces';

/* This is for the checkbox */
const label = { inputProps: { 'aria-label': 'Checkbox demo' } };

export enum PeopleOptions {
  ADULTS = 'adults',
  CHILDREN = 'children',
  BABIES = 'babies',
  MASCOTAS = 'mascotas',
  TOTAL = 'total',
}

export default function SelectPeople({
  typologyMaxCapacity,
  persons: { adults, children, babies, mascotas, total },
  aceptaMascotas,
  changeProps,
  handleClose,
}: ISelectPeople) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  const onClose = () => {
    handleClose(false);
  };

  //this states must be replaced by the functions
  // Adult state
  const addCondition = total < typologyMaxCapacity;
  const IncNumAdults = () => {
    if (addCondition) {
      changeProps(PeopleOptions.ADULTS, adults + 1);
    }
  };

  const decreaseCondition = total > 1 && adults > 1;
  const decreaseConditionChildren = total > 0 && children > 0;

  const DecNumAdults = () => {
    if (decreaseCondition) {
      changeProps(PeopleOptions.ADULTS, adults - 1);
    } else {
      return false;
    }
  };

  // Children state

  const IncNumChildren = () => {
    if (total < typologyMaxCapacity) {
      changeProps(PeopleOptions.CHILDREN, children + 1);
    } else {
      return false;
    }
  };
  const onClickMascotas = () => {
    if (!mascotas) {
      changeProps(PeopleOptions.MASCOTAS, true);
    } else {
      changeProps(PeopleOptions.MASCOTAS, false);
    }
  };
  const DecNumChildren = () => {
    if (total > 0 && children > 0) {
      changeProps(PeopleOptions.CHILDREN, children - 1);
    } else {
      return false;
    }
  };

  // Babies state - this count doesnt affect to totalPeople.

  const IncNumBabies = () => {
    if (babies < 20) {
      //This 100 value should be re-thought
      changeProps(PeopleOptions.BABIES, babies + 1);
    }
  };
  const DecNumBabies = () => {
    if (babies > 0) {
      changeProps(PeopleOptions.BABIES, babies - 1);
    } else {
      changeProps(PeopleOptions.BABIES, 0);
    }
  };

  function Content() {
    return (
      <StyledCardContent>
        <Grid
          container
          flexDirection="row"
          justifyContent="space-between"
          columns={2}
          alignItems="center"
        >
          <Grid item>
            <StyledTypographyCategory variant="subtitle1">
              Adultos
            </StyledTypographyCategory>
            <StyledTypographyDescription variant="caption">
              Más de 18 años
            </StyledTypographyDescription>
          </Grid>
          <Grid item container xs={6}>
            <Grid item container alignItems="center" justifyContent="flex-end">
              <Grid item>
                <StyledIconLabelButtons
                  onClick={DecNumAdults}
                  disabled={!decreaseCondition}
                  size="large"
                >
                  <StyledRemoveCircleOutlineOutlinedIcon fontSize="large" />
                </StyledIconLabelButtons>
              </Grid>
              <Grid item>
                <StyledTypographyCount variant="subtitle2">
                  {adults}
                </StyledTypographyCount>
              </Grid>
              {/* to be replaced by capacity.adults  */}
              <Grid item>
                <StyledIconLabelButtons
                  onClick={IncNumAdults}
                  disabled={!addCondition}
                  size="large"
                >
                  <StyledAddCircleOutlineOutlinedIcon
                    color={addCondition ? undefined : 'disabled'}
                    fontSize="large"
                  />
                </StyledIconLabelButtons>
              </Grid>
            </Grid>
          </Grid>
        </Grid>
        <StyledDiv>
          <Divider />
        </StyledDiv>
        <Grid
          container
          flexDirection="row"
          justifyContent="space-between"
          columns={2}
          alignItems="center"
        >
          <Grid item>
            <StyledTypographyCategory variant="subtitle1">
              Menores
            </StyledTypographyCategory>
            <StyledTypographyDescription variant="caption">
              2 a 17 años
            </StyledTypographyDescription>
          </Grid>
          <Grid item container xs={6}>
            <Grid item container alignItems="center" justifyContent="flex-end">
              <Grid item>
                <StyledIconLabelButtons
                  onClick={DecNumChildren}
                  disabled={!decreaseConditionChildren}
                  size="large"
                >
                  <StyledRemoveCircleOutlineOutlinedIcon fontSize="large" />
                </StyledIconLabelButtons>
              </Grid>
              <Grid item>
                <StyledTypographyCount variant="subtitle2">
                  {children}
                </StyledTypographyCount>{' '}
              </Grid>
              {/* to be replaced by capacity.children  */}
              <Grid item>
                <StyledIconLabelButtons
                  onClick={IncNumChildren}
                  disabled={!addCondition}
                  size="large"
                >
                  <StyledAddCircleOutlineOutlinedIcon
                    color={addCondition ? undefined : 'disabled'}
                    fontSize="large"
                  />
                </StyledIconLabelButtons>
              </Grid>
            </Grid>
          </Grid>
        </Grid>
        <StyledDiv>
          <Divider />
        </StyledDiv>
        <Grid
          container
          flexDirection="row"
          justifyContent="space-between"
          columns={2}
          alignItems="center"
        >
          <Grid item>
            <StyledTypographyCategory variant="subtitle1">
              Bebés
            </StyledTypographyCategory>
            <StyledTypographyDescription variant="caption">
              Menos de 2 años
            </StyledTypographyDescription>
          </Grid>
          <Grid item container xs={6}>
            <Grid item container alignItems="center" justifyContent="flex-end">
              <Grid item>
                <StyledIconLabelButtons
                  onClick={DecNumBabies}
                  disabled={babies <= 0}
                  size="large"
                >
                  <StyledRemoveCircleOutlineOutlinedIcon fontSize="large" />
                </StyledIconLabelButtons>
              </Grid>
              <Grid item>
                <StyledTypographyCount variant="subtitle2">
                  {babies}
                </StyledTypographyCount>{' '}
              </Grid>
              {/* to be replaced by capacity.babies  */}
              <Grid item>
                <StyledIconLabelButtons
                  onClick={IncNumBabies}
                  disabled={babies >= 20}
                  size="large"
                >
                  <StyledAddCircleOutlineOutlinedIcon fontSize="large" />
                </StyledIconLabelButtons>
              </Grid>
            </Grid>
          </Grid>
        </Grid>
        <StyledDiv>
          <Divider />
        </StyledDiv>
        <Grid
          container
          flexDirection="row"
          justifyContent="space-between"
          columns={2}
          alignItems="center"
        >
          <Grid item>
            <StyledTypographyFooter variant="subtitle1">
              ¿Viajás con mascotas?
            </StyledTypographyFooter>
          </Grid>
          <Grid item padding="8px">
            <StyledCheckbox
              onClick={onClickMascotas}
              disabled={!aceptaMascotas}
              checked={mascotas}
              {...label}
            />
          </Grid>
        </Grid>
        <Grid item padding="30px 0 0">
          {!aceptaMascotas ? (
            <StyledHelperText>
              Este alojamiento admite un{' '}
              <strong>máximo de {typologyMaxCapacity}</strong> personas, sin
              contar bebés. <strong>No permite</strong> hospedarse con{' '}
              <strong>mascotas</strong>.
            </StyledHelperText>
          ) : (
            <StyledHelperText>
              Este alojamiento admite un{' '}
              <strong>máximo de {typologyMaxCapacity}</strong> personas, sin
              contar bebés.
            </StyledHelperText>
          )}
        </Grid>
      </StyledCardContent>
    );
  }

  return (
    <div>
      {isMobile ? (
        <StyledContentMobile>
          <CardHeader
            title={
              <StyledTypographyHeader variant="subtitle2">
                Elegí la cantidad de huéspedes
              </StyledTypographyHeader>
            }
            action={
              <IconButton onClick={onClose}>
                <StyledCloseIcon />
              </IconButton>
            }
            disableTypography
          />
          <Content />
          <StyledDividerFooter>
            <Divider />
          </StyledDividerFooter>
          <Grid container>
            <StyledButtonApply variant="contained" fullWidth onClick={onClose}>
              Aplicar
            </StyledButtonApply>
          </Grid>
        </StyledContentMobile>
      ) : (
        <StyledCard>
          <Content />
          <StyledCardActions>
            <Grid container justifyContent={'flex-end'}>
              <StyledButtonApply
                size="large"
                variant="contained"
                fullWidth={isMobile ? true : false}
                onClick={onClose}
              >
                Aplicar
              </StyledButtonApply>
            </Grid>
          </StyledCardActions>
        </StyledCard>
      )}
    </div>
  );
}
