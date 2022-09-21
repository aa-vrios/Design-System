import React from 'react';
import Grid from '../Grid';
import Divider from '../Divider';
import { styled } from '@mui/material';
import Typography from '../Typography';
import Button from '../Button';
import IconLabelButtons from '../IconButton';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import RemoveCircleOutlineIcon from '@mui/icons-material/RemoveCircleOutline';
import CheckBoxOutlineBlankIcon from '@mui/icons-material/CheckBoxOutlineBlank';

export default function SelectPeople() {
  return (
    <>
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
      <Divider></Divider>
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
      <Divider></Divider>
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
      <Divider></Divider>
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
      <Button variant="contained" size="large">
        Label
      </Button>
    </>
  );
}
