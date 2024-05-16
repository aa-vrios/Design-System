/// <reference types="react" />
import { ReactInputVerificationCodeProps } from 'react-input-verification-code';
interface IInputCodigoVerificacion extends ReactInputVerificationCodeProps {
  disabled?: boolean;
  error?: boolean;
  value?: string;
  length?: number;
  id?: string;
}
declare function InputCodigoVerificacion({
  disabled,
  error,
  id,
  ...propsDefault
}: IInputCodigoVerificacion): JSX.Element;
export default InputCodigoVerificacion;
