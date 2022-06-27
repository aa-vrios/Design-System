import React, { ChangeEventHandler } from 'react';
import {
  FormControl,
  MenuItem,
  FormHelperText,
  TextField,
  styled,
} from '@mui/material';
import styles from './style';

export interface ISelect {
  nameOfTheKeyWithTheValue: string;
  nameOfTheKeyWithTheLabel: string;
  concatLabel: string;
  placeholder: string;
  value: string;
  onChange: ChangeEventHandler<HTMLInputElement | HTMLTextAreaElement>;
  name: string;
  data:
    | string[]
    | {
        [P: string]: string | number;
      }[];
  error: boolean;
  campo: string;
  variant: 'standard' | 'outlined' | 'filled' | undefined;
  helperText: string;
}

interface ISelectStyled {
  name: ISelect['name'];
}
const StyledFormControl = styled(FormControl)(({ name }: ISelectStyled) =>
  name == 'provincia' ? styles.selectUbicacion : styles.select,
);

function Select({
  nameOfTheKeyWithTheValue,
  nameOfTheKeyWithTheLabel,
  concatLabel,
  placeholder,
  value,
  onChange,
  name,
  data,
  error,
  campo,
  variant,
  helperText,
}: ISelect) {
  return (
    <StyledFormControl name={name} error={error ? error : false}>
      <TextField
        select
        label={placeholder}
        value={value}
        variant={variant}
        onChange={onChange}
        inputProps={{
          name,
        }}
      >
        {data.map((option) => {
          const valueItem: string | number =
            typeof option === 'string' || typeof option === 'number'
              ? option
              : option[nameOfTheKeyWithTheValue];
          const labelItem = `
            ${
              typeof option === 'string' || typeof option === 'number'
                ? option
                : option[nameOfTheKeyWithTheLabel]
            } ${concatLabel || ''}`;
          return (
            <MenuItem key={valueItem} value={valueItem}>
              {labelItem}
            </MenuItem>
          );
        })}
      </TextField>
      {error ? (
        <FormHelperText>El campo {campo} es obligatorio</FormHelperText>
      ) : null}
      {helperText ? <FormHelperText>{helperText}</FormHelperText> : null}
    </StyledFormControl>
  );
}

export default Select;
