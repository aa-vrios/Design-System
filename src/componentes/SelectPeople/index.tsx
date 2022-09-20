import React from 'react';
import Grid from '../Grid';
import Divider from '../Divider';
import { styled } from '@mui/material';
import Typography from '../Typography';
import Button from '../Button';

export default function SelectPeople() {
  return (
    <>
      <Grid container flexDirection="column" columns={6}>
        <Typography variant="subtitle2">
          Elegí la cantidad de huespedes
        </Typography>
        <Grid item>
          <Typography variant="subtitle1">Adultos</Typography>
          <Typography variant="caption">Más de 18 años</Typography>
        </Grid>
        <Grid item>
          <Typography variant="body2">Counter</Typography>
        </Grid>
        <Divider></Divider>
        <Grid item>
          <Typography variant="subtitle1">Menores</Typography>
          <Typography variant="caption">2 a 17 años</Typography>
        </Grid>
        <Grid item>
          <Typography variant="body2">Counter</Typography>
        </Grid>
        <Divider></Divider>
        <Grid item>
          <Typography variant="subtitle1">Bebés</Typography>
          <Typography variant="caption">Menos de 2 años</Typography>
        </Grid>
        <Grid item>
          <Typography variant="body2">Counter</Typography>
        </Grid>
        <Divider></Divider>
        <Grid item>
          <Typography variant="subtitle1">¿Viajás con mascotas?</Typography>
        </Grid>
        <Grid item>
          <Typography variant="body2">Tilde</Typography>
        </Grid>
      </Grid>
      <Button variant="contained" size="large"></Button>
    </>
  );
}
