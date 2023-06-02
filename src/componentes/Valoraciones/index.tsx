import React from 'react';
import StarIcon from '@mui/icons-material/Star';
import Link from '../Link';
import styles from './style';
import Typography from '../Typography';
import { styled } from '@mui/material';

interface IValoraciones {
  anchor: string;
  average: number;
  href?: string;
  children: number;
}

const StyledDiv = styled(`div`)(() => styles.root);
const StyledStarIcon = styled(StarIcon)(() => styles.starColor);

export default function Valoraciones(props: IValoraciones) {
  const { anchor, average, href, children } = props; //Creo una prop que es el valor promedio ya que en todos los casos hay que mostrar el puntaje, y para el resto de lo que se quiere mostrar usar props.children
  //tambien creo una prop href para que en el caso de valoracionLink pasar la url.

  const pluralOSingular = () => {
    if (children == 0) {
      return 0;
    } else if (children == 1) {
      return 'valoración';
    } else {
      return 'valoraciones';
    }
  };

  const averageToShow = new Intl.NumberFormat('en-IN', {
    maximumSignificantDigits: 3,
  }).format(average);

  let numeroMostrar = '';

  if (averageToShow.length == 1) {
    numeroMostrar = averageToShow + ',0';
  } else if (averageToShow.length > 3) {
    numeroMostrar = averageToShow.slice(0, -1);
  } else {
    numeroMostrar = averageToShow;
  }

  //Evalúo el anchor y según el caso  elijo qué renderizar
  let selectedAnchorRender = null;
  switch (anchor) {
    case 'valoracionPromedio':
      selectedAnchorRender = (
        <Typography>{numeroMostrar.replace('.', ',')}</Typography>
      );
      break;
    case 'valoracionTotal':
      selectedAnchorRender = (
        <Typography>
          {numeroMostrar} · {children}
        </Typography>
      );
      break;
    case 'valoracionLink':
      selectedAnchorRender = (
        <Typography fontWeight={600}>
          {`${numeroMostrar.replace('.', ',')} · `}
          <Link
            underline="always"
            href={href}
          >{`${children} ${pluralOSingular()}`}</Link>
        </Typography>
      );
      break;
  }

  return (
    <StyledDiv {...props}>
      <StyledStarIcon />
      {selectedAnchorRender}
    </StyledDiv>
  );
}
