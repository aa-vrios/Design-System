import React, { ReactNode } from 'react';
import { Modal, Box, IconButton } from '@mui/material';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import CloseIcon from '@mui/icons-material/Close';

interface ILightBox {
  open: boolean;
  imagesList: ReactNode[];
  handleClose: () => void;
  gotoNext: () => void;
  gotoPrevious: () => void;
  active: number;
}

function LightBox({
  open,
  active,
  imagesList,
  handleClose,
  gotoPrevious,
  gotoNext,
}: ILightBox) {
  return (
    <Modal open={open}>
      <Box
        sx={{
          display: 'flex',
          height: '100%',
          flexDirection: 'column',
          padding: '1rem',
        }}
      >
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'flex-end',
          }}
        >
          <IconButton
            sx={{ color: '#FFFFFF', paddingRight: '1%' }}
            onClick={handleClose}
          >
            <CloseIcon fontSize="large" />
          </IconButton>
        </Box>
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            height: '100%',
          }}
        >
          <IconButton
            onClick={gotoPrevious}
            sx={{
              color: '#FFFFFF',
              position: 'absolute',
              left: '1%',
              top: '50%',
            }}
          >
            <ChevronLeftIcon fontSize="large" />
          </IconButton>
          {imagesList[active]}
          <IconButton
            onClick={gotoNext}
            sx={{
              color: '#FFFFFF',
              position: 'absolute',
              right: '1%',
              top: '50%',
            }}
          >
            <ChevronRightIcon fontSize="large" />
          </IconButton>
        </Box>
      </Box>
    </Modal>
  );
}

export default LightBox;
