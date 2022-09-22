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

const StyledCardContent = styled(CardContent)`
  padding: 16px 16px 40px 16px;
`;

const StyledCardActions = styled(CardActions)`
  padding: 16px;
`;

const AppCounter = () => {
  const [count, setCount] = useState(0);
  const IncNum = () => {
    setCount(count + 1);
  };
  const DecNum = () => {
    if (count > 0) setCount(count - 1);
    else {
      setCount(0);
    }
  };
  return (
    <>
      <Grid
        container
        flexDirection="row"
        justifyContent="space-between"
        columns={2}
      >
        <IconLabelButtons
          onClick={DecNum}
          size="small"
          startIcon={<RemoveCircleOutlineIcon />}
        ></IconLabelButtons>
        <Typography variant="body2">{count}</Typography>
        <IconLabelButtons
          onClick={IncNum}
          size="small"
          startIcon={<AddCircleOutlineIcon />}
        ></IconLabelButtons>
      </Grid>
    </>
  );
};

export default function SelectPeople() {
  return (
    <StyledCard>
      <StyledCardContent>
        <Typography variant="subtitle2">
          Elegí la cantidad de huespedes
        </Typography>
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
          <Grid item> "Acá va la funcion cont" </Grid>
        </Grid>
        <Divider margin="20px 0 20px 0" />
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
              <IconLabelButtons
                size="small"
                startIcon={<RemoveCircleOutlineIcon />}
              ></IconLabelButtons>
              <Typography variant="body2">2</Typography>
              <IconLabelButtons
                size="small"
                startIcon={<AddCircleOutlineIcon />}
              ></IconLabelButtons>
            </Grid>
          </Grid>
        </Grid>
        <Divider margin="20px 0 20px 0" />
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
              <IconLabelButtons
                size="small"
                startIcon={<RemoveCircleOutlineIcon />}
              ></IconLabelButtons>
              <Typography variant="body2">2</Typography>
              <IconLabelButtons
                size="small"
                startIcon={<AddCircleOutlineIcon />}
              ></IconLabelButtons>
            </Grid>
          </Grid>
        </Grid>
        <Divider margin="20px 0 20px 0" />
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
            <IconLabelButtons
              size="small"
              startIcon={<CheckBoxOutlineBlankIcon />}
            ></IconLabelButtons>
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
