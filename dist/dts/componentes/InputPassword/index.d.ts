/// <reference types="react" />
import { TextFieldProps } from '@mui/material/TextField';
import PropTypes from 'prop-types';
declare const InputPassword: {
  (props: TextFieldProps): JSX.Element;
  propTypes: {
    onChange: PropTypes.Validator<(...args: any[]) => any>;
    value: PropTypes.Validator<any>;
  };
};
export default InputPassword;
