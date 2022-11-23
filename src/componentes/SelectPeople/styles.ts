import { styled, IconButton, FormHelperText } from '@mui/material';
import Grid from '../Grid';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import Checkbox from '@mui/material/Checkbox';
import AddCircleOutlineOutlinedIcon from '@mui/icons-material/AddCircleOutlineOutlined';
import CloseIcon from '@mui/icons-material/Close';
import RemoveCircleOutlineOutlinedIcon from '@mui/icons-material/RemoveCircleOutlineOutlined';
import Typography from '../Typography';
import Button from '../Button';

export const StyledContentMobile = styled(Grid)`
  width: 100%;
  background-color: #fff;
  position: fixed;
  bottom: 0;
  left: 0;
  border-top-left-radius: 8px;
  border-top-right-radius: 8px;
  box-shadow: 0px -1px 12px -4px rgba(0, 0, 0, 0.25);
  z-index: 999999;
`;

export const StyledCard = styled(Card)`
  padding: 0 0 0 0;
  max-height: 600px;
`;

export const StyledCardContent = styled(CardContent)(
  ({ theme }) => `
  padding: 16px 16px 16px 16px;
  ${theme.breakpoints.down('sm')}{
    margin-bottom: 0px;
  }
`,
);

export const StyledCardActions = styled(CardActions)`
  padding: 0px 0px 0px 0px;
  flex-direction: column;
  margin: 0 0px 0px 0px;
`;

export const StyledDiv = styled('div')`
  padding: 20px 0 20px 0;
  margin-bottom: 0px;
`;

export const StyledDividerFooter = styled('div')`
  padding-top: 0px;
`;

export const StyledTypographyHeader = styled(Typography)`
  font-size: 14px;
  font-weight: 500;
  line-height: 21.98px;
  width: 207px;
  height: 22px;
`;

export const StyledTypographyCategory = styled(Typography)`
  font-size: 16px;
  line-height: 28px;
  width: 60px;
  height: 28px;
  font-weight: 600;
`;

export const StyledTypographyDescription = styled(Typography)`
  font-size: 14px;
  width: 90px;
  height: 20px;
  font-weight: 400;
  font-size: 12px;
  line-height: 19.92px;
  color: rgba(0, 0, 0, 0.6);
`;

export const StyledTypographyCount = styled(Typography)`
  font-weight: 600;
  font-size: 16px;
  text-align: center;
  width: 20px;
`;

export const StyledTypographyFooter = styled(Typography)`
  font-size: 16px;
  line-height: 28px;
  height: 28px;
  font-weight: 600;
`;

export const StyledCloseIcon = styled(CloseIcon)`
  font-size: 20px;
  color: rgba(0, 0, 0, 0.54);
  padding-top: 5px;
`;

export const StyledIconLabelButtons = styled(IconButton)`
  color: #00acc1;
`;

export const StyledButtonApply = styled(Button)`
  text-transform: none;
  margin: 16px 16px 16px 16px;
  background-color: #00acc1;
  font-weight: 600;
`;

export const StyledRemoveCircleOutlineOutlinedIcon = styled(
  RemoveCircleOutlineOutlinedIcon,
)`
  height: 20px;
  width: 20px;
`;

export const StyledAddCircleOutlineOutlinedIcon = styled(
  AddCircleOutlineOutlinedIcon,
)`
  height: 20px;
  width: 20px;
`;

export const StyledCheckbox = styled(Checkbox)`
  width: 18px;
  height: 18px;
  margin: 3px 0 0 0;
  color: rgba(0, 172, 193, 1);
`;

export const StyledHelperText = styled(FormHelperText)`
  font-size: 0.9rem;
`;
