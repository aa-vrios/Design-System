export const styles = {
  xs: { '& .MuiPaper-root': { width: '444px', maxWidth: '444px' } },
  small: { '& .MuiPaper-root': { width: '600px', maxWidth: '600px' } },
  medium: { '& .MuiPaper-root': { width: '900px', maxWidth: '900px' } },
  large: { '& .MuiPaper-root': { width: '1200px', maxWidth: '1200px' } },
};
export const stylesModal = {
  backdrop: {
    '& .MuiBackdrop-root': {
      backgroundColor: 'rgba(0, 0, 0, 0.6)',
    },
  },
  container: {
    '& .MuiPaper-root': {
      borderRadius: '8px',
      backgroundColor: '#FFFFFF',
      color: 'rgba(0, 0, 0, .54)',
    },
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottom: 'solid 1px  rgba(0, 0, 0, 0.23)',
    padding: '16px',
    overflowY: 'hidden',
  },
  bodyContent: {
    height: '90%',
  },
  desk: {
    '& .MuiPaper-root': { width: 328, maxWidth: 880, maxHeight: 768 },
  },
  button: {
    '& ': {
      color: 'rgba(0, 0, 0, .54)',
    },
    '&:hover': {
      background: 'rgba(0, 0, 0, .09)',
    },
  },
};
