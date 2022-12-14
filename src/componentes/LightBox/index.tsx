import React, { ReactNode } from 'react';
import { Modal, Box, IconButton, styled } from '@mui/material';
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
const Container = styled(Box)`
  display: flex;
  flex-direction: column;
  height: 100%;
  padding: 1rem;
`;
const Header = styled(Box)`
  display: flex;
  justify-content: flex-end;
`;
const BodyBox = styled(Box)`
  diplay: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
`;
const CloseButton = styled(IconButton)`
  color: #ffffff;
  padding-right: 1%;
`;
const ButtonLeft = styled(IconButton)`
  color: #ffffff;
  position: absolute;
  left: 1%;
  top: 50%;
`;
const ButtonRight = styled(IconButton)`
  color: #ffffff;
  position: absolute;
  right: 1%;
  top: 50%;
`;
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
      <Container>
        <Header>
          <CloseButton onClick={handleClose}>
            <CloseIcon fontSize="large" />
          </CloseButton>
        </Header>
        <BodyBox>
          <ButtonLeft onClick={gotoPrevious}>
            <ChevronLeftIcon fontSize="large" />
          </ButtonLeft>
          {imagesList[active]}
          <ButtonRight onClick={gotoNext}>
            <ChevronRightIcon fontSize="large" />
          </ButtonRight>
        </BodyBox>
      </Container>
    </Modal>
  );
}

export default LightBox;
