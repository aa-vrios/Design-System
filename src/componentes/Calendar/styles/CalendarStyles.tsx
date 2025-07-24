import React from 'react';
import { alpha, GlobalStyles, useTheme } from '@mui/material';

export const CalendarStyles = () => {
  const theme = useTheme();

  return (
    <GlobalStyles
      styles={{
        /* 
         Variables y root
       */
        '.rdp-root': {
          '--rdp-accent-color': theme.palette.primary.main,
          '--rdp-font-size': '0.75rem',
          '--rdp-accent-background-color': alpha(
            theme.palette.primary.main,
            0.2,
          ),
          '--rdp-day-height': '2.75rem',
          '--rdp-day-width': '2.75rem',
          '--rdp-day_button-border-radius': '100%',
          '--rdp-day_button-border': '0.125rem solid transparent',
          '--rdp-day_button-height': '2.625rem',
          '--rdp-day_button-width': '2.625rem',
          '--rdp-selected-border': '0.125rem solid var(--rdp-accent-color)',
          '--rdp-disabled-opacity': '0.5',
          '--rdp-outside-opacity': '0.75',
          '--rdp-today-color': 'var(--rdp-accent-color)',
          '--rdp-dropdown-gap': '0.5rem',
          '--rdp-months-gap': '2rem',
          '--rdp-nav_button-disabled-opacity': '0.5',
          '--rdp-nav_button-height': '2.25rem',
          '--rdp-nav_button-width': '2.25rem',
          '--rdp-nav-height': '2.75rem',
          '--rdp-range_middle-background-color':
            'var(--rdp-accent-background-color)',
          '--rdp-range_middle-color': 'inherit',
          '--rdp-range_start-color': 'white',
          '--rdp-range_start-background':
            'linear-gradient(var(--rdp-gradient-direction), transparent 50%, var(--rdp-range_middle-background-color) 50%)',
          '--rdp-range_start-date-background-color': 'var(--rdp-accent-color)',
          '--rdp-range_end-background':
            'linear-gradient(var(--rdp-gradient-direction), var(--rdp-range_middle-background-color) 50%, transparent 50%)',
          '--rdp-range_end-color': 'white',
          '--rdp-range_end-date-background-color': 'var(--rdp-accent-color)',
          '--rdp-week_number-border-radius': '100%',
          '--rdp-week_number-border': '0.125rem solid transparent',
          '--rdp-week_number-height': 'var(--rdp-day-height)',
          '--rdp-week_number-opacity': '0.75',
          '--rdp-week_number-width': 'var(--rdp-day-width)',
          '--rdp-weeknumber-text-align': 'center',
          '--rdp-weekday-opacity': '0.6',
          '--rdp-weekday-padding': '0.5rem 0rem',
          '--rdp-weekday-text-align': 'center',
          '--rdp-gradient-direction': '90deg',
          '--rdp-animation_duration': '0.3s',
          '--rdp-animation_timing': 'cubic-bezier(0.4, 0, 0.2, 1)',
          position: 'relative',
          boxSizing: 'border-box',
        },
        ".rdp-root[dir='rtl']": {
          '--rdp-gradient-direction': '-90deg',
        },
        ".rdp-root[data-broadcast-calendar='true']": {
          '--rdp-outside-opacity': 'unset',
        },

        /* 
         Box sizing
       */
        '.rdp-root *, .rdp-root *::before, .rdp-root *::after': {
          boxSizing: 'border-box',
        },

        /* 
         Día (celda) y botón
       */
        '.rdp-day': {
          width: 'var(--rdp-day-width)',
          height: 'var(--rdp-day-height)',
          textAlign: 'center',
          fontSize: 'var(--rdp-font-size)',
          borderTop: '2px solid white',
        },
        '.rdp-day_button': {
          background: 'none',
          padding: 0,
          margin: 0,
          cursor: 'pointer',
          font: 'inherit',
          color: 'inherit',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: 'var(--rdp-day_button-width)',
          height: 'var(--rdp-day_button-height)',
          border: 'var(--rdp-day_button-border)',
          borderRadius: 'var(--rdp-day_button-border-radius)',
        },
        '.rdp-day_button:disabled': {
          opacity: 'var(--rdp-disabled-opacity)',
          cursor: 'revert',
        },

        /* 
         Caption y dropdowns
       */
        '.rdp-caption_label': {
          zIndex: 1,
          position: 'relative',
          display: 'inline-flex',
          alignItems: 'center',
          whiteSpace: 'nowrap',
          border: 0,
        },
        '.rdp-dropdown:focus-visible ~ .rdp-caption_label': {
          outline: '0.3125rem auto Highlight',
        },
        '.rdp-dropdowns': {
          position: 'relative',
          display: 'inline-flex',
          alignItems: 'center',
          gap: 'var(--rdp-dropdown-gap)',
        },
        '.rdp-dropdown': {
          zIndex: 2,
          opacity: 0,
          appearance: 'none',
          position: 'absolute',
          insetBlockStart: 0,
          insetBlockEnd: 0,
          insetInlineStart: 0,
          width: '100%',
          margin: 0,
          padding: 0,
          cursor: 'inherit',
          border: 'none',
          lineHeight: 'inherit',
        },
        '.rdp-dropdown_root': {
          position: 'relative',
          display: 'inline-flex',
          alignItems: 'center',
        },
        ".rdp-dropdown_root[data-disabled='true'] .rdp-chevron": {
          opacity: 'var(--rdp-disabled-opacity)',
        },

        /* 
         Navegación
       */
        '.rdp-nav': {
          position: 'absolute',
          insetBlockStart: 0,
          insetInlineEnd: 0,
          display: 'flex',
          alignItems: 'center',
          height: 'var(--rdp-nav-height)',
        },
        '.rdp-button_next, .rdp-button_previous': {
          border: 'none',
          background: 'none',
          padding: 0,
          margin: 0,
          cursor: 'pointer',
          font: 'inherit',
          color: 'inherit',
          MozAppearance: 'none',
          WebkitAppearance: 'none',
          appearance: 'none',
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative',
          width: 'var(--rdp-nav_button-width)',
          height: 'var(--rdp-nav_button-height)',
        },
        '.rdp-button_next:disabled, .rdp-button_next[aria-disabled="true"], .rdp-button_previous:disabled, .rdp-button_previous[aria-disabled="true"]':
          {
            opacity: 'var(--rdp-nav_button-disabled-opacity)',
            cursor: 'revert',
          },
        '.rdp-chevron': {
          display: 'inline-block',
          fill: 'var(--rdp-accent-color)',
        },
        ".rdp-root[dir='rtl'] .rdp-nav .rdp-chevron": {
          transform: 'rotate(180deg)',
          transformOrigin: '50%',
        },

        /* 
         Meses y grid
       */
        '.rdp-months': {
          position: 'relative',
          display: 'flex',
          flexWrap: 'wrap',
          gap: 'var(--rdp-months-gap)',
          maxWidth: 'fit-content',
        },
        '.rdp-month_grid': {
          borderCollapse: 'collapse',
        },
        '.rdp-month_caption': {
          display: 'flex',
          alignContent: 'center',
          height: 'var(--rdp-nav-height)',
          fontWeight: 'normal',
          textTransform: 'capitalize',
          marginLeft: '0.75rem',
          '@media (min-width:600px)': {
            justifyContent: 'center',
            marginLeft: '0',
          },
        },

        /* 
         Weekdays & week numbers
       */
        '.rdp-weekday': {
          opacity: 'var(--rdp-weekday-opacity)',
          padding: 'var(--rdp-weekday-padding)',
          fontWeight: 400,
          fontSize: 'var(--rdp-font-size)',
          textAlign: 'var(--rdp-weekday-text-align)',
          textTransform: 'capitalize',
        },
        '.rdp-week_number': {
          opacity: 'var(--rdp-week_number-opacity)',
          fontWeight: 400,
          fontSize: 'var(--rdp-font-size)',
          height: 'var(--rdp-week_number-height)',
          width: 'var(--rdp-week_number-width)',
          border: 'var(--rdp-week_number-border)',
          borderRadius: 'var(--rdp-week_number-border-radius)',
          textAlign: 'var(--rdp-weeknumber-text-align)',
        },

        /* 
         Modificadores de día
       */
        '.rdp-today:not(.rdp-outside)': {
          color: 'var(--rdp-today-color)',
        },
        '.rdp-selected': {
          fontWeight: 'normal',
          fontSize: 'var(--rdp-font-size)',
        },
        '.rdp-selected:last-of-type': {
          borderRadius: '0 50% 50% 0',
        },
        '.rdp-selected:first-of-type': {
          borderRadius: '50% 0 0 50%',
        },
        '.rdp-selected .rdp-day_button': {
          border: 'var(--rdp-selected-border)',
        },
        '.rdp-outside': {
          opacity: 'var(--rdp-outside-opacity)',
        },
        '.rdp-disabled': {
          opacity: 'var(--rdp-disabled-opacity)',
        },
        '.rdp-hidden': {
          visibility: 'hidden',
          color: 'var(--rdp-range_start-color)',
        },
        '.rdp-range_start': {
          background: 'var(--rdp-range_start-background)',
          fontWeight: 'bold',
        },
        '.rdp-range_start .rdp-day_button': {
          backgroundColor: 'var(--rdp-range_start-date-background-color)',
          color: 'var(--rdp-range_start-color)',
        },
        '.rdp-range_middle': {
          backgroundColor: 'var(--rdp-range_middle-background-color)',
        },
        '.rdp-range_middle .rdp-day_button': {
          border: 'unset',
          borderRadius: 'unset',
          color: 'var(--rdp-range_middle-color)',
        },
        '.rdp-range_end': {
          background: 'var(--rdp-range_end-background)',
          color: 'var(--rdp-range_end-color)',
          fontWeight: 'bold',
        },
        '.rdp-range_end .rdp-day_button': {
          backgroundColor: 'var(--rdp-range_end-date-background-color)',
          color: 'var(--rdp-range_start-color)',
        },
        '.rdp-range_start.rdp-range_end': {
          background: 'revert',
        },
        '.rdp-focusable': {
          cursor: 'pointer',
        },
        '.rdp-selected:not(.rdp-range_middle):not(.rdp-range_end):not(.rdp-range_start) .rdp-day_button':
          {
            backgroundColor: 'var(--rdp-accent-color)',
            color: 'white',
            border: 'var(--rdp-selected-border)',
            fontWeight: 'bold',
          },
        /* overrides */
        '.rdp-day.rdp-disabled.rdp-selected': {
          opacity: '1',
        },
        '.rdp-day.rdp-disabled.rdp-selected .rdp-day_button:disabled': {
          opacity: '1',
        },
        '.rdp-hidden + .rdp-selected': {
          borderRadius: '50% 0 0 50%',
        },
        'td.rdp-day.rdp-selected.rdp-range_middle:has(+ td.rdp-outside)': {
          borderRadius: '0 50% 50% 0',
        },

        /* 
         Animaciones
       */
        '@keyframes rdp-slide_in_left': {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(0)' },
        },
        '@keyframes rdp-slide_in_right': {
          '0%': { transform: 'translateX(100%)' },
          '100%': { transform: 'translateX(0)' },
        },
        '@keyframes rdp-slide_out_left': {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-100%)' },
        },
        '@keyframes rdp-slide_out_right': {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(100%)' },
        },
        '.rdp-weeks_before_enter': {
          animation:
            'rdp-slide_in_left var(--rdp-animation_duration) var(--rdp-animation_timing) forwards',
        },
        '.rdp-weeks_before_exit': {
          animation:
            'rdp-slide_out_left var(--rdp-animation_duration) var(--rdp-animation_timing) forwards',
        },
        '.rdp-weeks_after_enter': {
          animation:
            'rdp-slide_in_right var(--rdp-animation_duration) var(--rdp-animation_timing) forwards',
        },
        '.rdp-weeks_after_exit': {
          animation:
            'rdp-slide_out_right var(--rdp-animation_duration) var(--rdp-animation_timing) forwards',
        },
        // rtl overrides
        ".rdp-root[dir='rtl'] .rdp-weeks_after_enter": {
          animation:
            'rdp-slide_in_left var(--rdp-animation_duration) var(--rdp-animation_timing) forwards',
        },
        ".rdp-root[dir='rtl'] .rdp-weeks_before_exit": {
          animation:
            'rdp-slide_out_right var(--rdp-animation_duration) var(--rdp-animation_timing) forwards',
        },
        ".rdp-root[dir='rtl'] .rdp-weeks_before_enter": {
          animation:
            'rdp-slide_in_right var(--rdp-animation_duration) var(--rdp-animation_timing) forwards',
        },
        ".rdp-root[dir='rtl'] .rdp-weeks_after_exit": {
          animation:
            'rdp-slide_out_left var(--rdp-animation_duration) var(--rdp-animation_timing) forwards',
        },
        '@keyframes rdp-fade_in': {
          from: { opacity: 0 },
          to: { opacity: 1 },
        },
        '@keyframes rdp-fade_out': {
          from: { opacity: 1 },
          to: { opacity: 0 },
        },
        '.rdp-caption_after_enter, .rdp-caption_before_enter': {
          animation:
            'rdp-fade_in var(--rdp-animation_duration) var(--rdp-animation_timing) forwards',
        },
        '.rdp-caption_after_exit, .rdp-caption_before_exit': {
          animation:
            'rdp-fade_out var(--rdp-animation_duration) var(--rdp-animation_timing) forwards',
        },
      }}
    />
  );
};
