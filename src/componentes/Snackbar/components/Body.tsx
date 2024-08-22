import React from 'react';
import { StyledComponentProps, styled } from '@mui/material';
import Icon from './Icon';

const severityColors = {
    success: {
      color: '#123214',
      backgroundColor: '#E6EFE6',
      borderColor: '#2E7D32',
    },
    error: {
      color: '#541313',
      backgroundColor: '#FAE6E6',
      borderColor: '#d32f2f',
    },
};

interface BodyProps {
    children: React.ReactNode
    severity: 'success' | 'error'
}

interface StyledBodyProps extends StyledComponentProps<'div'> {
    severity: 'success' | 'error';
}

const StyledBody = styled('div')<StyledBodyProps>(({ severity }) => ({
    color: severityColors[severity].color,
    backgroundColor: severityColors[severity].backgroundColor,
    border: `1px solid ${severityColors[severity].borderColor}`,
    padding: '0.5rem 1rem',
    borderRadius: '0.25rem',
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
}));

const Body = ({ children, severity }: BodyProps) => {
    return (
        <StyledBody severity={severity}>
            <Icon severity={severity} />
            {children}
        </StyledBody>
    )
}

export default Body;
