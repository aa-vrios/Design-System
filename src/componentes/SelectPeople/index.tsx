import React, { useState } from 'react';
import Grid from '../Grid';
import Divider from '../Divider';
import { useMediaQuery, useTheme, styled } from '@mui/material';
import Typography from '../Typography';
import Button from '../Button';
import IconLabelButtons from '../IconButton';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import RemoveCircleOutlineIcon from '@mui/icons-material/RemoveCircleOutline';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardHeader from '@mui/material/CardHeader';
import CloseIcon from '@mui/icons-material/Close';
import Checkbox from '@mui/material/Checkbox';

interface ISelectPeople {
  typologyMaxCapacity: number;
  capacity?: {
    adults: number | null;
    children: number | null;
    babies: number | null;
  };
  /*   totalPeople?: number | null; */ //this property will be assigned later
}

/* This is for the checkbox */
const label = { inputProps: { 'aria-label': 'Checkbox demo' } };

const StyledCard = styled(Card)`
  padding: 16px;
  height: 600px;
`;

//para investigar, cómo estilizar los componentes creados?

const StyledCardContent = styled(CardContent)`
  padding: 16px 16px 40px 16px;
`;

const StyledCardActions = styled(CardActions)`
  padding: 16px;
`;

const StyledDiv = styled('div')`
  padding: 20px 0 20px 0;
`;

const StyledDivider = styled('div')`
  padding-top: 20px;
`;

const StyledTypographyHeader = styled(Typography)`
  font-size: 14px;
`;

const StyledCloseIcon = styled(CloseIcon)`
font - size: 20px;
color: rgba(0, 0, 0, 0.54);
padding - top: 5px;
`;

const StyledIconLabelButtons = styled(IconLabelButtons)`
  padding: 0px 0px 0px 10px;
`;

/* const typologyMaxCapacity = 6; */

export default function SelectPeople({
  typologyMaxCapacity,
  capacity,
}: ISelectPeople) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  //this states must be replaced by the functions

  const [countAdults, setCountAdults] = useState(0);
  const [countChildren, setCountChildren] = useState(0);
  const [countBabies, setCountBabies] = useState(0);
  const [totalPeople, setTotalPeople] = useState(0);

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
    if (totalPeople > 0 && countAdults > 0) {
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
            <StyledTypographyHeader>
              Elegi la cantidad de huespedes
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
            <Typography variant="subtitle1">Adultos</Typography>
            <Typography variant="caption">Más de 18 años</Typography>
          </Grid>
          <Grid item>
            <Grid
              container
              flexDirection="row"
              justifyContent="space-between"
              columns={2}
            >
              <StyledIconLabelButtons
                onClick={DecNumAdults}
                size="small"
                startIcon={<RemoveCircleOutlineIcon />}
              ></StyledIconLabelButtons>
              <Typography variant="body2">{countAdults}</Typography>{' '}
              {/* to be replaced by capacity.adults  */}
              <StyledIconLabelButtons
                onClick={IncNumAdults}
                size="small"
                startIcon={<AddCircleOutlineIcon />}
              ></StyledIconLabelButtons>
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
            <Typography variant="subtitle1">Menores</Typography>
            <Typography variant="caption">2 a 17 años</Typography>
          </Grid>
          <Grid item>
            <Grid
              container
              flexDirection="row"
              justifyContent="space-between"
              columns={2}
            >
              <StyledIconLabelButtons
                size="small"
                startIcon={<RemoveCircleOutlineIcon />}
                onClick={DecNumChildren}
              ></StyledIconLabelButtons>
              <Typography variant="body2">{countChildren}</Typography>{' '}
              {/* to be replaced by capacity.children  */}
              <StyledIconLabelButtons
                size="small"
                startIcon={<AddCircleOutlineIcon />}
                onClick={IncNumChildren}
              ></StyledIconLabelButtons>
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
            <Typography variant="subtitle1">Bebés</Typography>
            <Typography variant="caption">Menos de 2 años</Typography>
          </Grid>
          <Grid item>
            <Grid
              container
              flexDirection="row"
              justifyContent="space-between"
              columns={2}
            >
              <StyledIconLabelButtons
                onClick={DecNumBabies}
                size="small"
                startIcon={<RemoveCircleOutlineIcon />}
              ></StyledIconLabelButtons>
              <Typography variant="body2">{countBabies}</Typography>{' '}
              {/* to be replaced by capacity.babies  */}
              <StyledIconLabelButtons
                onClick={IncNumBabies}
                size="small"
                startIcon={<AddCircleOutlineIcon />}
              ></StyledIconLabelButtons>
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
            <Typography variant="subtitle1">¿Viajás con mascotas?</Typography>
          </Grid>
          <Grid item>
            <Checkbox {...label} />
          </Grid>
        </Grid>
      </StyledCardContent>
      <StyledDivider>
        <Divider />
      </StyledDivider>
      <StyledCardActions>
        <StyledDiv>
          <Divider />
        </StyledDiv>
        <Grid container justifyContent={'flex-end'}>
          <Button
            size="large"
            variant="contained"
            fullWidth={isMobile ? true : false}
          >
            Aplicar
          </Button>
        </Grid>
      </StyledCardActions>
    </StyledCard>
  );
}
