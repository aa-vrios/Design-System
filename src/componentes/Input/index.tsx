import React from 'react';
import PropTypes from 'prop-types';
import { TextField } from '@mui/material';
import type { TextFieldProps } from '@mui/material';

export default function Input(props: TextFieldProps) {
  const propsDefault: TextFieldProps = {
    ...props,
  };
  return <TextField {...propsDefault} />;
}

//Defino las props que son obligatorias
Input.propTypes = {
  onChange: PropTypes.func.isRequired,
  value: PropTypes.any.isRequired,
};
