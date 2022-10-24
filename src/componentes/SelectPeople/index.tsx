import React, { useState } from 'react';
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

interface ISelectPeople {
  typologyMaxCapacity: number;
  aceptaMascotas: boolean;
  returnTotalPeople: (value: number) => void;
  returnMascotas: (value: boolean) => void;
}

/* This is for the checkbox */
const label = { inputProps: { 'aria-label': 'Checkbox demo' } };

const StyledCard = styled(Card)`
  padding: 0 0 0 0;
  max-height: 600px;
`;

const StyledCardContent = styled(CardContent)(
  `
  padding: 16px 16px 40px 16px;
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

export default function SelectPeople({
  typologyMaxCapacity,
  aceptaMascotas,
  returnTotalPeople,
  returnMascotas,
}: ISelectPeople) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  const [countAdults, setCountAdults] = useState(
    typologyMaxCapacity >= 2 ? 2 : 1,
  );
  const [countChildren, setCountChildren] = useState(0);
  const [countBabies, setCountBabies] = useState(0);
  const [totalPeople, setTotalPeople] = useState(
    typologyMaxCapacity >= 2 ? 2 : 1,
  );
  const [mascotas, setMascotas] = useState(false);
  const [checked, setCheck] = useState(false);

  const onClickAplicar = () => {
    returnTotalPeople(totalPeople);
    returnMascotas(mascotas);
  };

  const onClickMascotas = () => {
    setMascotas(true);
    setCheck(!checked);
  };

  const onErrorMascotas = () => {
    setCheck(false);
  };

  // Adult state

  const IncNumAdults = () => {
    if (totalPeople < typologyMaxCapacity) {
      setCountAdults(countAdults + 1);
      setTotalPeople(totalPeople + 1);
    } else {
      return false;
    }
  };
  const DecNumAdults = () => {
    if (totalPeople > 0 && countAdults > 1) {
      setCountAdults(countAdults - 1);
      setTotalPeople(totalPeople - 1);
    } else {
      return false;
    }
  };

  // Children state

  const IncNumChildren = () => {
    if (totalPeople < typologyMaxCapacity) {
      setCountChildren(countChildren + 1);
      setTotalPeople(totalPeople + 1);
    } else {
      return false;
    }
  };
  const DecNumChildren = () => {
    if (totalPeople > 0 && countChildren > 0) {
      setCountChildren(countChildren - 1);
      setTotalPeople(totalPeople - 1);
    } else {
      return false;
    }
  };

  // Babies state - this count doesnt affect to totalPeople.

  const IncNumBabies = () => {
    if (countBabies < 100) {
      //This 100 value should be re-thought
      setCountBabies(countBabies + 1);
    }
  };
  const DecNumBabies = () => {
    if (countBabies > 0) {
      setCountBabies(countBabies - 1);
    } else {
      setCountBabies(0);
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
                  disabled={countAdults === 1}
                  onClick={DecNumAdults}
                >
                  <StyledRemoveCircleOutlineOutlinedIcon />
                </StyledIconLabelButtons>
              </Grid>
              <Grid item>
                <StyledTypographyCount variant="subtitle2">
                  {countAdults}
                </StyledTypographyCount>
              </Grid>
              {/* to be replaced by capacity.adults  */}
              <Grid item>
                <StyledIconLabelButtons
                  disabled={totalPeople === typologyMaxCapacity}
                  onClick={IncNumAdults}
                >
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
                  disabled={countChildren === 0}
                  onClick={DecNumChildren}
                >
                  <StyledRemoveCircleOutlineOutlinedIcon />
                </StyledIconLabelButtons>
              </Grid>
              <Grid item>
                <StyledTypographyCount variant="subtitle2">
                  {countChildren}
                </StyledTypographyCount>{' '}
              </Grid>
              {/* to be replaced by capacity.children  */}
              <Grid item>
                <StyledIconLabelButtons
                  disabled={totalPeople === typologyMaxCapacity}
                  onClick={IncNumChildren}
                >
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
                  disabled={countBabies === 0}
                  onClick={DecNumBabies}
                >
                  <StyledRemoveCircleOutlineOutlinedIcon />
                </StyledIconLabelButtons>
              </Grid>
              <Grid item>
                <StyledTypographyCount variant="subtitle2">
                  {countBabies}
                </StyledTypographyCount>{' '}
              </Grid>
              {/* to be replaced by capacity.babies  */}
              <Grid item>
                <StyledIconLabelButtons
                  disabled={countBabies === 20}
                  onClick={IncNumBabies}
                >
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
              disabled={!aceptaMascotas}
              onClick={aceptaMascotas ? onClickMascotas : onErrorMascotas}
              checked={checked}
              {...label}
            />
          </Grid>
          <Grid container textAlign="center">
            <Grid item marginTop={4}>
              <StyledTypographyDescription variant="caption">
                {`Este alojamiento admite un máximo de ${typologyMaxCapacity}
               personas, sin contar bebés. ${
                 !aceptaMascotas ? 'No permite hospedarse con mascotas' : ''
               }`}
              </StyledTypographyDescription>
            </Grid>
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
            onClick={onClickAplicar}
            fullWidth={isMobile ? true : false}
          >
            Aplicar
          </StyledButtonApply>
        </Grid>
      </StyledCardActions>
    </StyledCard>
  );
}
