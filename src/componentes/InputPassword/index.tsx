import React, { useState } from 'react';
import TextField, { TextFieldProps } from '@mui/material/TextField';
import InputAdornment from '@mui/material/InputAdornment';
import IconButton from '@mui/material/IconButton';
import VisibilityIcon from '@mui/icons-material/Visibility';
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff';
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
          {showPassword === true ? <VisibilityIcon /> : <VisibilityOffIcon />}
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
