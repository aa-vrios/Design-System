import React, { useEffect, useMemo, useState } from 'react';
import { Dayjs } from 'dayjs';
import { Box, useTheme, styled } from '@mui/material';
import useMediaQuery from '@mui/material/useMediaQuery';
import Grid from '../../../Grid';
import Typography from '../../../Typography';
import Button from '../../../Button';

interface IActions {
  actions?: Array<'clear' | 'accept' | 'cancel' | 'today' | 'disabled'>;
  handleClose: (value: boolean) => void;
  startDate?: Dayjs | null;
  endDate?: Dayjs | null;
  onClear: () => void;
  onSetToday: () => void;
}

const StyledGrid = styled(Grid)(
  ({ theme }) => `
    padding: 0 1.5rem;
    display: flex;
    height: 2.6rem;
    ${theme.breakpoints.down('sm')} {
      justify-content: space-between;
      border-block-start: .063rem solid #E0E0E0;
      padding-block: .5rem;
      padding-inline: .2rem;
    },
  `,
);

const StyledDate = styled(Box)(
  ({ theme }) => `
    display: flex;
    flex-direction: row;
    align-items: center;
    gap: 1rem;
    justify-content: flex-start;
    ${theme.breakpoints.down('sm')} {
      justify-content: center;
      padding: 0.5rem 0;
      width: 100%
    }
  `,
);

const StyledButtonAccept = styled(Button)(
  ({ theme }) => ` 
    font-weight: 600;
    text-transform: capitalize;
    background: #00ACC1;
    box-shadow: ${theme.shadows[2]};
    padding: .5rem 1.375rem;
    &:hover {
      background: #0097a7;
    };
    ${theme.breakpoints.down('sm')} {
      flex-grow: 2;
    }; `,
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

const ActionBar = ({
  actions,
  startDate,
  endDate,
  handleClose,
  onClear,
  onSetToday,
}: IActions) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const nights = useMemo(
    () => startDate && endDate ? endDate.diff(startDate, 'day') : 0, 
    [startDate, endDate]
  );

  const [debouncedNights, setDebouncedNights] = useState(nights);

  const handleAccept = () => {
    if (startDate === endDate) {
      onClear();
    }
    handleClose(false);
  };

  const handleCancel = () => {
    onClear();
    handleClose(false);
  };

  const ACTION_TYPES = {
    clear: { label: 'Borrar', func: onClear },
    cancel: { label: 'Cancelar', func: handleCancel },
    accept: { label: 'Aplicar', func: handleAccept, name: 'accept' },
    today: { label: 'Hoy', func: onSetToday },
    disabled: null,
  };

  const actionsArray = actions || [];

  const actionItems = actionsArray.map((actionType: keyof typeof ACTION_TYPES) => {
    const action = ACTION_TYPES[actionType];
    return action ? action : null;
  }).filter(Boolean);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedNights(nights);
    }, 300);

    return () => {
      clearTimeout(handler);
    };
  }, [nights]);

  return (
    <StyledGrid container>
      <Grid item md={9} lg={9} sm={9} xs={12}  alignItems="center">
        {((startDate !== null && endDate !== null) && (!Number.isNaN(debouncedNights) && debouncedNights > 0 )) && (
          <StyledDate>
            <Typography variant="subtitle1" fontSize="1rem" fontWeight={600}>
              {debouncedNights} {debouncedNights === 1 ? 'noche' : 'noches'}
            </Typography>
            <Typography
              variant="body1"
              fontSize="1rem"
              fontWeight={400}
              color={'rgba(0, 0, 0, 0.6)'}
            >
              {startDate?.format('D [de] MMM.') || ''} -{' '}
              {endDate?.format('D [de] MMM.') || ''}
            </Typography>
          </StyledDate>
        )}
      </Grid>
      <Grid 
        item 
        md={3} 
        lg={3} 
        sm={3} 
        xs={12} 
        display="flex" 
        flexDirection={isMobile ? 'column' : 'row'}
        justifyContent="flex-end"
        >
        {actionItems.map((action: any) => {
          if (action.name === 'accept') {
            return (
              <StyledButtonAccept
                key={action.label}
                onClick={action.func}
                variant="contained"
                fullWidth={isMobile}
              >
                {action.label}
              </StyledButtonAccept>
            );
          }
          return (
            <StyledButton
              key={action.label}
              onClick={action.func}
              variant={action.name === 'disable' ? 'contained' : undefined}
              disabled={action.name === 'disable'}
              fullWidth={isMobile}
            >
              {action.label}
            </StyledButton>
          );
        })}
      </Grid>
    </StyledGrid>
  );
};

export default ActionBar;
