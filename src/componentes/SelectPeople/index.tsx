import React from 'react';
import Grid from '../Grid';
import Divider from '../Divider';
import { useMediaQuery, useTheme, styled, IconButton } from '@mui/material';
import Typography from '../Typography';
import Button from '../Button';
import AddCircleOutlineOutlinedIcon from '@mui/icons-material/AddCircleOutlineOutlined';
import RemoveCircleOutlineOutlinedIcon from '@mui/icons-material/RemoveCircleOutlineOutlined';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardHeader from '@mui/material/CardHeader';
import CloseIcon from '@mui/icons-material/Close';
import Checkbox from '@mui/material/Checkbox';

/* This is for the checkbox */
const label = { inputProps: { 'aria-label': 'Checkbox demo' } };

const StyledCard = styled(Card)`
  padding: 0 0 0 0;
  max-height: 600px;
`;

const StyledCardContent = styled(CardContent)(
  ({ theme }) => `
  padding: 16px 16px 40px 16px;
  ${theme.breakpoints.down('sm')}{
    margin-bottom: 80px;
  }
`,
);

const StyledCardActions = styled(CardActions)`
  padding: 0px 0px 0px 0px;
  flex-direction: column;
  margin: 0 0px 0px 0px;
`;

const StyledDiv = styled('div')`
  padding: 20px 0 20px 0;
  margin-bottom: 0px;
`;

const StyledDividerFooter = styled('div')`
  padding-top: 0px;
`;

const StyledTypographyHeader = styled(Typography)`
  font-size: 14px;
  line-height: 21.98px;
  width: 207px;
  height: 22px;
`;

const StyledTypographyCategory = styled(Typography)`
  font-size: 16px;
  line-height: 28px;
  width: 60px;
  height: 28px;
  font-weight: 600;
`;

const StyledTypographyDescription = styled(Typography)`
  font-size: 14px;
  width: 90px;
  height: 20px;
  font-weight: 400;
  font-size: 12px;
  line-height: 19.92px;
  letter: 0.4px;
  color: rgba(0, 0, 0, 0.6);
`;

const StyledTypographyCount = styled(Typography)`
  font-weight: 600;
  font-size: 16px;
`;

const StyledTypographyFooter = styled(Typography)`
  font-size: 16px;
  line-height: 28px;
  height: 28px;
  font-weight: 600;
`;

const StyledCloseIcon = styled(CloseIcon)`
  font-size: 20px;
  color: rgba(0, 0, 0, 0.54);
  padding-top: 5px;
`;

const StyledIconLabelButtons = styled(IconButton)`
  color: #00acc1;
`;

const StyledButtonApply = styled(Button)`
  text-transform: none;
  margin: 16px 16px 16px 16px;
  background-color: #00acc1;
`;

const StyledRemoveCircleOutlineOutlinedIcon = styled(
  RemoveCircleOutlineOutlinedIcon,
)`
  height: 20px;
  width: 20px;
`;

const StyledAddCircleOutlineOutlinedIcon = styled(AddCircleOutlineOutlinedIcon)`
  height: 20px;
  width: 20px;
`;
const StyledCheckbox = styled(Checkbox)`
  width: 18px;
  height: 18px;
  margin: 3px 0 0 0;
  color: rgba(0, 172, 193, 1);
`;

export enum PeopleOptions {
  ADULTS = 'adults',
  CHILDREN = 'children',
  BABIES = 'babies',
  MASCOTAS = 'mascotas',
  TOTAL = 'total',
}

interface ISelectPeople {
  typologyMaxCapacity: number;
  aceptaMascotas: boolean;
  capacity?: {
    adults: number | null;
    children: number | null;
    babies: number | null;
  };
  persons: {
    adults: number;
    children: number;
    babies: number;
    total: number;
    mascotas: boolean;
  };
  changeProps: (key: string, value: unknown) => void;
  handleClose: (value: boolean) => void;
  /*   totalPeople?: number | null; */ //this property will be assigned later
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

  return (
    <StyledCard>
      {isMobile && (
        <CardHeader
          title={
            <StyledTypographyHeader variant="subtitle2">
              Elegí la cantidad de huespedes
            </StyledTypographyHeader>
          }
          action={<StyledCloseIcon />}
          disableTypography
        />
      )}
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
                >
                  <StyledRemoveCircleOutlineOutlinedIcon />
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
                >
                  <StyledAddCircleOutlineOutlinedIcon
                    color={addCondition ? undefined : 'disabled'}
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
                <StyledIconLabelButtons onClick={DecNumChildren}>
                  <StyledRemoveCircleOutlineOutlinedIcon />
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
                >
                  <StyledAddCircleOutlineOutlinedIcon
                    color={addCondition ? undefined : 'disabled'}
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
                <StyledIconLabelButtons onClick={DecNumBabies}>
                  <StyledRemoveCircleOutlineOutlinedIcon />
                </StyledIconLabelButtons>
              </Grid>
              <Grid item>
                <StyledTypographyCount variant="subtitle2">
                  {babies}
                </StyledTypographyCount>{' '}
              </Grid>
              {/* to be replaced by capacity.babies  */}
              <Grid item>
                <StyledIconLabelButtons onClick={IncNumBabies}>
                  <StyledAddCircleOutlineOutlinedIcon />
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
          <Grid item sx={{ padding: '8px' }}>
            <StyledCheckbox
              onClick={onClickMascotas}
              checked={mascotas}
              {...label}
            />
          </Grid>
        </Grid>
        <Grid container marginTop={3}>
          <Grid item>
            <Typography variant="body2">
              {`Este alojamiento admite un máximo de ${typologyMaxCapacity}
              personas, sin contar bebés.${
                !aceptaMascotas ? ' No permite hospedarse con mascotas.' : ''
              } `}
            </Typography>
          </Grid>
        </Grid>
      </StyledCardContent>
      {isMobile && (
        <StyledDividerFooter>
          <Divider />
        </StyledDividerFooter>
      )}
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
  );
}
