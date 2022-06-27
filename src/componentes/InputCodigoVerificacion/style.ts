export const defaultStyles = {
  '& .ReactInputVerificationCode__item': {
    position: 'relative',
    color: '#262626',
    fontWeight: 600,
    border: '1px solid grey',
    boxShadow: 'none',
  },
  '& .ReactInputVerificationCode__item:hover': {
    border: '1px solid black',
  },
  '& .ReactInputVerificationCode__item.is-active': {
    border: '1px solid #00acc1',
  },
  '& .ReactInputVerificationCode__item:after': {
    content: '""',
    display: 'block',
    position: 'absolute',
    left: 0,
    bottom: 0,
    right: 0,
    transition: 'background-color 1s ease-out',
  },
};

export const customStylesOnError = {
  ...defaultStyles,
  '& .ReactInputVerificationCode__item': {
    border: '1px solid red',
    boxShadow: 'none',
    fontWeight: 400,
  },
};
//Creo estilo para cuando disabled = true
export const customStylesDisabled = {
  ...defaultStyles,
  '& .ReactInputVerificationCode__item': {
    color: '#E5E5E5',
    pointerEvents: 'none',
  },
};
