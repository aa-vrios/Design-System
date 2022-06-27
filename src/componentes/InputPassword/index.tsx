import React, { useState } from 'react';
import { TextField, InputAdornment, IconButton } from '@mui/material';
import { Visibility, VisibilityOff } from '@mui/icons-material';
import type { TextFieldProps } from '@mui/material';
import PropTypes from 'prop-types';

const InputPassword = (props: TextFieldProps) => {
  // Password state management --->
  const [showPassword, setShowPassword] = useState(false);

  const handleClickShowPassword = () => {
    setShowPassword(!showPassword);
  };

  const showPasswordIcon = {
    endAdornment: (
      <InputAdornment position="end">
        <IconButton onClick={handleClickShowPassword}>
          {showPassword === true ? <Visibility /> : <VisibilityOff />}
        </IconButton>
      </InputAdornment>
    ),
  };

  // Props por defecto --->
  const defaultProps = {
    inputProps: {
      type: showPassword ? 'text' : 'password',
    },
    InputProps: showPasswordIcon,
    ...props,
  };

  return <TextField {...defaultProps} />;
};

InputPassword.propTypes = {
  onChange: PropTypes.func.isRequired,
  value: PropTypes.any.isRequired,
};

export default InputPassword;
