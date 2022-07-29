import React from 'react';
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  styled,
} from '@mui/material';

interface IModal {
  texto: string;
  titulo?: string;
  open: boolean;
  onClose: () => void;
  onCancelar?: () => void;
  onAceptar: () => void;
  botonAceptarTexto?: string;
  botonCancelarTexto?: string;
  invertirDestacado?: boolean;
}

const StyledButton = styled(Button)(({ theme }) => ({
  colorCeleste: {
    color: theme.palette.primary.main,
  },
}));

export function Modal({
  texto,
  titulo,
  open,
  onClose,
  onCancelar,
  onAceptar,
  botonAceptarTexto,
  botonCancelarTexto,
  invertirDestacado,
}: IModal) {
  return (
    <Dialog open={open} onClose={onClose} aria-labelledby="dialog-title">
      {titulo ? <DialogTitle id="dialog-title">{titulo}</DialogTitle> : null}
      <DialogContent>
        <DialogContentText id="alert-dialog-description">
          {texto}
        </DialogContentText>
      </DialogContent>
      <DialogActions>
        {onCancelar ? (
          <StyledButton
            onClick={onCancelar}
            variant={invertirDestacado ? 'outlined' : 'text'}
            color="primary"
          >
            {botonCancelarTexto || 'Cancelar'}
          </StyledButton>
        ) : null}

        <StyledButton onClick={onAceptar} autoFocus>
          {botonAceptarTexto || 'Aceptar'}
        </StyledButton>
      </DialogActions>
    </Dialog>
  );
}
export default Modal;
