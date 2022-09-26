import React, { useState } from 'react';
import Grid from '../Grid';
import Divider from '../Divider';
import { styled } from '@mui/material';
import Typography from '../Typography';
import Button from '../Button';
import IconLabelButtons from '../IconButton';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import RemoveCircleOutlineIcon from '@mui/icons-material/RemoveCircleOutline';
import CheckBoxOutlineBlankIcon from '@mui/icons-material/CheckBoxOutlineBlank';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';

const StyledCard = styled(Card)`
  padding: 16px;
  height: 600px;
`;

//para investigar, cómo estilizar los componentes creados?

const StyledDivider = styled(Divider)`
  & .Mui-divider-root {
    margin: 2000px 0 20px 0;
  }
`;

const StyledCardContent = styled(CardContent)`
  padding: 16px 16px 40px 16px;
`;

const StyledCardActions = styled(CardActions)`
  padding: 16px;
`;

const StyledTypographyHeader = styled(Typography)`
  padding: 16px;
`;

const StyledIconLabelButtons = styled(IconLabelButtons)`
  padding: 0px 0px 0px 10px;
`;

//preguntar si hay un límite general por tipologia o por edad

const typologyCapacity = 6;

export default function SelectPeople() {
  const [countAdults, setCountAdults] = useState(0);
  const [countChildren, setCountChildren] = useState(0);
  const [countBabies, setCountBabies] = useState(0);
  const [totalPeople, setTotalPeople] = useState(0);

  // Adult state

  const IncNumAdults = () => {
    if (totalPeople < typologyCapacity) {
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
    if (totalPeople < typologyCapacity) {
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
    if (countBabies < typologyCapacity) {
      setCountBabies(countBabies + 1);
    } else {
      setCountBabies(typologyCapacity);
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
      <StyledCardContent>
        <StyledTypographyHeader variant="subtitle2">
          Elegí la cantidad de huespedes
        </StyledTypographyHeader>
        <Grid
          container
          flexDirection="row"
          justifyContent="space-between"
          columns={2}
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
              <Typography variant="body2">{countAdults}</Typography>
              <StyledIconLabelButtons
                onClick={IncNumAdults}
                size="small"
                startIcon={<AddCircleOutlineIcon />}
              ></StyledIconLabelButtons>
            </Grid>
          </Grid>
        </Grid>
        <StyledDivider />
        <Grid
          container
          flexDirection="row"
          justifyContent="space-between"
          columns={2}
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
              <Typography variant="body2">{countChildren}</Typography>
              <StyledIconLabelButtons
                size="small"
                startIcon={<AddCircleOutlineIcon />}
                onClick={IncNumChildren}
              ></StyledIconLabelButtons>
            </Grid>
          </Grid>
        </Grid>
        <StyledDivider />
        <Grid
          container
          flexDirection="row"
          justifyContent="space-between"
          columns={2}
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
              <Typography variant="body2">{countBabies}</Typography>
              <StyledIconLabelButtons
                onClick={IncNumBabies}
                size="small"
                startIcon={<AddCircleOutlineIcon />}
              ></StyledIconLabelButtons>
            </Grid>
          </Grid>
        </Grid>
        <StyledDivider margin="20px 0 20px 0" />
        <Grid
          container
          flexDirection="row"
          justifyContent="space-between"
          columns={2}
        >
          <Grid item>
            <Typography variant="subtitle1">¿Viajás con mascotas?</Typography>
          </Grid>
          <Grid item>
            <StyledIconLabelButtons
              size="small"
              startIcon={<CheckBoxOutlineBlankIcon />}
            ></StyledIconLabelButtons>
          </Grid>
        </Grid>
      </StyledCardContent>
      <StyledCardActions>
        <Button variant="contained" size="large">
          Aplicar
        </Button>
      </StyledCardActions>
    </StyledCard>
  );
}
