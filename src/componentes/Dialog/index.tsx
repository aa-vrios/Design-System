import React, {
  ReactElement,
  ReactNode,
  useEffect,
  useRef,
  useState,
} from 'react';
import {
  Dialog as DialogMUI,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  styled,
  CircularProgress,
  Box,
} from '@mui/material';
import Close from '@mui/icons-material/Close';

interface IDialog {
  actions?: ReactElement[];
  children: ReactNode;
  loading?: boolean;
  size?: 'mobile' | 'small' | 'medium' | 'large';
  open: boolean;
  onClose: VoidFunction;
  title: string;
}

interface IStyledDialog {
  size: IDialog['size'];
}

const sizeNumbers = {
  mobile: '100%',
  small: '38rem',
  medium: '55rem',
  large: '75rem',
};

const StyledDialog = styled(DialogMUI)<IStyledDialog>(
  ({ size = 'medium' }) => `
  & .MuiPaper-root {
    width: ${sizeNumbers[size]}; 
    max-width: ${sizeNumbers[size]}; 
  }`,
);

const StyledTitle = styled(DialogTitle)(
  ({ theme }) => `
    font-family: 'Plus Jakarta Sans', sans-serif;
    font-size: 1rem;
    font-weight: 500;
    line-height: 1.25rem;
    ${theme.breakpoints.up('lg')} {
      font-size: 1.25rem;
      font-weight: 700;
      line-height: 2rem;  
    }
  `,
);

const StyledCloseButton = styled(IconButton)`
  color: rgba(0, 0, 0, 0.541);
  padding: 0;
  position: absolute;
  right: 1.5rem;
  top: 1rem;
`;

const Dialog = ({
  actions,
  children,
  loading,
  open = true,
  size = 'medium',
  title,
  onClose,
}: IDialog) => {
  const contentRef = useRef<HTMLDivElement>(null);
  const [contentHeight, setContentHeight] = useState<number | undefined>(
    undefined,
  );

  useEffect(() => {
    if (contentRef.current && !loading) {
      setContentHeight(contentRef.current.clientHeight);
    }
  }, [loading, open, children]);

  return (
    <StyledDialog
      aria-labelledby="dialog-title"
      aria-describedby="dialog-content"
      data-testid="dialog"
      open={open}
      role="dialog"
      size={size}
    >
      {loading ? (
        <Box
          aria-busy="true"
          aria-live="polite"
          alignItems="center"
          display="flex"
          height={contentHeight ? `${contentHeight}px` : '26.25rem'}
          justifyContent="center"
          role="status"
        >
          <CircularProgress
            sx={{ color: '#00ACC1' }}
            aria-label="Cargando..."
          />
        </Box>
      ) : (
        <>
          <StyledTitle id="dialog-title" p="1.5rem">
            {title}
          </StyledTitle>
          <StyledCloseButton aria-label="Cerrar diálogo" onClick={onClose}>
            <Close />
          </StyledCloseButton>
          <DialogContent
            dividers
            id="dialog-content"
            sx={{ overflowX: 'hidden' }}
            ref={contentRef}
          >
            {children}
          </DialogContent>
          <DialogActions sx={{ padding: '1rem 1.5rem' }}>
            {actions?.map((action, index) => (
              <div key={index}>{action}</div>
            ))}
          </DialogActions>
        </>
      )}
    </StyledDialog>
  );
};

export default Dialog;
