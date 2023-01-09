import React from 'react';
import { Dayjs } from 'dayjs';
import {
  LocalizationProvider,
  DateRangePickerDayProps,
  DateRange,
  DateRangePickerDay,
} from '@mui/x-date-pickers-pro';
import { AdapterDayjs } from '@mui/x-date-pickers-pro/AdapterDayjs';
import { useTheme, styled } from '@mui/material';
import useMediaQuery from '@mui/material/useMediaQuery';
import Paper from '@mui/material/Paper';
import { PickersActionBarProps } from '@mui/x-date-pickers/PickersActionBar';
import {
  useLocaleText,
  WrapperVariantContext,
} from '@mui/x-date-pickers/internals';
import Grid from '../Grid';
import Input from '../Input';
import Button from '../Button';
require('dayjs/locale/es');
import StyledCalendar from './styles';

interface ICalendar {
  actions?: Array<'clear' | 'accept' | 'cancel' | 'today' | 'disabled'>;
  startDate?: Dayjs | null;
  endDate?: Dayjs | null;
  blockedDays?: string[];
  onChange?: (e: DateRange<Dayjs>) => void;
  handleClose: (value: boolean) => void;
}

interface IActions extends PickersActionBarProps {
  handleClose: (value: boolean) => void;
  startDate?: Dayjs | null;
  endDate?: Dayjs | null;
}

const StyledContainer = styled(Paper)(
  ({ theme }) => `
  max-width: 36.875rem;
  justify-content: center;
  border-radius: .5rem;
  box-shadow: ${theme.shadows[4]};
  padding: 1.5rem;
`,
);

const StyledGrid = styled(Grid)(
  ({ theme }) => `
  justify-content: flex-end;
  ${theme.breakpoints.down('sm')} {
    justify-content: space-between;
    border-block-start: .063rem solid #E0E0E0;
    padding-block: .5rem;
    padding-inline: .2rem;
  },
`,
);

const StyledButton = styled(Button)(
  ({ theme }) => `
  text-transform: capitalize;
  font-weight: 600;
  color: rgb(0, 172, 193);
  padding: .5rem 1.375rem;
  &:last-of-type {
  box-shadow: ${theme.shadows[2]};
    margin-inline-start: .5rem;
    ${theme.breakpoints.down('sm')} {
      flex-grow: 2;
    };
  };
`,
);
const StyledButtonAccept = styled(Button)(
  ({ theme }) => ` 
  font-weight: 600;
  text-transform: capitalize;
  background: #00ACC1;
  box-shadow: ${theme.shadows[2]};
  padding: .5rem 1.375rem;
  margin-inline-start: .5rem;
  &:hover {
    background: #0097a7;
  }
  ${theme.breakpoints.down('sm')} {
    flex-grow: 2;
  }; `,
);

const CustomActionBar = ({
  onClear,
  onSetToday,
  handleClose,
  actions,
  startDate,
  endDate,
}: IActions) => {
  const handleAccept = () => {
    if (startDate === endDate) {
      onClear;
    } else {
      handleClose(false);
    }
  };
  const handleCancel = () => {
    onClear;
    handleClose(false);
  };
  const wrapperVariant = React.useContext(WrapperVariantContext);
  const localeText = useLocaleText();
  const actionsArray =
    typeof actions === 'function' ? actions(wrapperVariant) : actions;

  if (actionsArray == null || actionsArray.length === 0) {
    return null;
  }

  const actionItems = actionsArray?.map((actionType: string) => {
    switch (actionType) {
      case 'clear':
        return { label: localeText.clearButtonLabel, func: onClear };
      case 'cancel':
        return { label: 'Cancelar', func: handleCancel };
      case 'accept':
        return { label: 'Aplicar', func: handleAccept, name: 'accept' };
      case 'today':
        return { label: localeText.todayButtonLabel, func: onSetToday };
      case 'disabled':
        return { label: 'Aplicar', name: 'disable' };
      default:
        return null;
    }
  });

  return (
    <StyledGrid container>
      {actionItems.map((action: any) => {
        if (action.name === 'accept') {
          return (
            <StyledButtonAccept
              key={action.label}
              onClick={action.func}
              variant="contained"
            >
              {action.label}
            </StyledButtonAccept>
          );
        } else if (action.name === 'disable') {
          return (
            <StyledButton
              id="disable"
              key={action.label}
              variant="contained"
              disabled
            >
              {action.label}
            </StyledButton>
          );
        }
        return (
          <StyledButton key={action.label} onClick={action.func}>
            {action.label}
          </StyledButton>
        );
      })}
    </StyledGrid>
  );
};

function DateRangePicker({
  actions,
  startDate,
  endDate,
  blockedDays,
  onChange,
  handleClose,
}: ICalendar) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  const dateRange = [startDate ? startDate : null, endDate ? endDate : null];

  const renderBlockedDays = (
    date: any,
    dateRangePickerDayProps: DateRangePickerDayProps<any>,
  ) => {
    const stringifiedDate = date.toISOString().slice(0, 10);
    if (blockedDays?.includes(stringifiedDate)) {
      return <DateRangePickerDay {...dateRangePickerDayProps} disabled />;
    }
    return <DateRangePickerDay {...dateRangePickerDayProps} />;
  };

  return (
    <LocalizationProvider
      dateAdapter={AdapterDayjs}
      adapterLocale="es"
      localeText={{ start: 'Entrada', end: 'Salida' }}
    >
      <StyledCalendar
        displayStaticWrapperAs="desktop"
        value={dateRange}
        onChange={onChange}
        components={{
          ActionBar: CustomActionBar,
          handleClose: handleClose,
        }}
        componentsProps={{
          actionBar: {
            actions: actions,
            handleClose: handleClose,
          },
        }}
        calendars={isMobile ? 1 : 2}
        dayOfWeekFormatter={(day: string) =>
          `${day.charAt(0).toUpperCase()}${day.charAt(1)}`
        }
        disablePast
        disableHighlightToday
        renderDay={renderBlockedDays}
        renderInput={(startProps: any, endProps: any) => (
          <>
            <Input {...startProps} />
            <Grid sx={{ mx: 2 }}> - </Grid>
            <Input {...endProps} />
          </>
        )}
      />
    </LocalizationProvider>
  );
}

export default function Calendar({
  actions,
  startDate,
  endDate,
  blockedDays,
  onChange,
  handleClose,
}: ICalendar) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  return isMobile ? (
    <DateRangePicker
      handleClose={handleClose}
      onChange={onChange}
      actions={actions}
      startDate={startDate}
      endDate={endDate}
      blockedDays={blockedDays}
    />
  ) : (
    <StyledContainer>
      <DateRangePicker
        handleClose={handleClose}
        onChange={onChange}
        actions={actions}
        startDate={startDate}
        endDate={endDate}
        blockedDays={blockedDays}
      />
    </StyledContainer>
  );
}
