import { StaticDateRangePicker } from '@mui/x-date-pickers-pro';
import { styled } from '@mui/material';

const colors: any = {
  mainColor: 'rgb(0, 172, 193)',
  mainColorLight: 'rgba(0, 171, 193, 0.849)',
  rangeBandColor: 'rgb(224, 245, 248)',
  secondaryColor: 'rgba(0, 172, 193, 0.12)',
};

const StyledCalendar = styled(StaticDateRangePicker, colors)`
  & div.css-193bp28 {
    width: 100%;
    min-width: 280px;
  }

  & div.css-mvmu1r {
    margin: 0.094rem;
  }

  & span.css-10wpov9-MuiTypography-root {
    font-weight: 700;
    text-transform: capitalize;
  }

  & .css-i4bv87-MuiSvgIcon-root {
    color: ${colors.mainColor};
  }

  &
    button.css-jwafdq-MuiButtonBase-root-MuiPickersDay-root-MuiDateRangePickerDay-day.Mui-selected {
    border-radius: 4px;
    background-color: ${colors.mainColor};
  }

  &
    button.css-jwafdq-MuiButtonBase-root-MuiPickersDay-root-MuiDateRangePickerDay-day.Mui-selected:hover {
    background-color: ${colors.mainColorLight};
  }

  &
    button.css-pgdzhj-MuiButtonBase-root-MuiPickersDay-root-MuiDateRangePickerDay-day.Mui-selected {
    border-radius: 4px;
    background-color: ${colors.mainColor};
  }

  &
    button.css-qhrdzm-MuiButtonBase-root-MuiPickersDay-root-MuiDateRangePickerDay-day:hover {
    border: none;
    border-radius: 4px;
  }

  & div.css-18japi0-MuiDateRangePickerDay-rangeIntervalPreview {
    border: 2px dashed transparent;
  }

  & div.css-1orce5z-MuiDateRangePickerDay-root {
    border-radius: 4px;
  }

  &
    button.css-l5pdik-MuiButtonBase-root-MuiPickersDay-root-MuiDateRangePickerDay-day {
    border-radius: none;
  }

  & div.css-lsgr692-MuiDateRangePickerDay-rangeIntervalPreview {
    background-color: ${colors.rangeBandColor};
  }

  & div.css-1m3meum-MuiDateRangePickerDay-root {
    background-color: ${colors.rangeBandColor};
  }

  & div.css-1h14vs8-MuiDateRangePickerDay-root {
    background-color: ${colors.rangeBandColor};
  }

  &
    button.css-qhrdzm-MuiButtonBase-root-MuiPickersDay-root-MuiDateRangePickerDay-day {
    border-radius: 0;
  }

  &
    div.MuiDateRangePickerDay-rangeIntervalPreview
    .css-1o490ea-MuiDateRangePickerDay-rangeIntervalPreview {
    border-radius: 0;
  }

  &
    button.css-l5pdik-MuiButtonBase-root-MuiPickersDay-root-MuiDateRangePickerDay-day {
    border-radius: 0;
  }

  & div.css-13idowi-MuiDateRangePickerDay-root:last-of-type {
    border-radius: 0;
  }

  & div.css-9klgws-MuiDateRangePickerDay-root:last-of-type {
    border-radius: 0;
  }

  & div.css-1lfmqym-MuiDateRangePickerDay-root {
    background-color: transparent;
  }

  & div.css-1h14vs8-MuiDateRangePickerDay-root {
    border-top-left-radius: 4px;
    border-bottom-left-radius: 4px;
  }

  & div.css-1m3meum-MuiDateRangePickerDay-root {
    border-top-right-radius: 4px;
    border-bottom-right-radius: 4px;
  }

  & div.css-1m3meum-MuiDateRangePickerDay-root:first-of-type {
    border-top-left-radius: 4px;
    border-bottom-left-radius: 4px;
  }

  & div.css-1f2kitb-MuiDateRangePickerDay-root {
    background-color: ${colors.secondaryColor};
  }

  &
    button.css-jwafdq-MuiButtonBase-root-MuiPickersDay-root-MuiDateRangePickerDay-day:focus.Mui-selected {
    background-color: ${colors.mainColor};
  }

  &
    button.css-pgdzhj-MuiButtonBase-root-MuiPickersDay-root-MuiDateRangePickerDay-day.Mui-selected {
    background-color: ${colors.mainColor};
  }

  &
    button.css-pgdzhj-MuiButtonBase-root-MuiPickersDay-root-MuiDateRangePickerDay-day:focus.Mui-selected {
    background-color: ${colors.mainColor};
  }

  &
    button.css-pgdzhj-MuiButtonBase-root-MuiPickersDay-root-MuiDateRangePickerDay-day:focus.Mui-selected:hover {
    background-color: ${colors.mainColorLight};
  }

  &
    button.css-pgdzhj-MuiButtonBase-root-MuiPickersDay-root-MuiDateRangePickerDay-day.Mui-selected:hover {
    background-color: ${colors.mainColorLight};
  }

  & div.css-1m3meum-MuiDateRangePickerDay-root:hover {
    background-color: ${colors.mainColorLight};
  }

  & div.css-1f2kitb-MuiDateRangePickerDay-root:last-of-type {
    border-radius: 4px;
  }

  & div.css-1f2kitb-MuiDateRangePickerDay-root:first-of-type {
    border-radius: 4px;
  }

  & div.css-w25sph-MuiDateRangePickerDay-root:last-of-type {
    border-top-right-radius: 4px;
    border-bottom-right-radius: 4px;
  }
  & div.css-w25sph-MuiDateRangePickerDay-root:first-of-type {
    border-top-left-radius: 4px;
    border-bottom-left-radius: 4px;
  }

  & div.css-lsgr692-MuiDateRangePickerDay-rangeIntervalPreview {
    border: none;
  }

  & div.css-lq5t8tz-MuiDateRangePickerDay-root {
    background-color: transparent;
    border-radius: 4px;
  }

  & div.css-1xiejpl-MuiDateRangePickerDay-root {
    background-color: transparent;
  }

  & div.css-1dj40dz-MuiDateRangePickerDay-root:hover,
  .css-1dj40dz-MuiDateRangePickerDay-root:focus {
    background-color: transparent;
  }

  & div.css-1xiejpl-MuiDateRangePickerDay-root:hover,
  .css-1xiejpl-MuiDateRangePickerDay-root:focus {
    background-color: transparent;
  }

  & div.css-1tape97:not(:last-of-type) {
    border-right: initial;
  }

  & div.css-1l1wsfz-MuiDateRangePickerDay-root:hover,
  .css-1l1wsfz-MuiDateRangePickerDay-root:focus {
    background-color: transparent;
  }

  & div.css-20b7q8-MuiDateRangePickerDay-root:hover,
  .css-20b7q8-MuiDateRangePickerDay-root:focus {
    background-color: transparent;
  }

  & div.css-1dj40dz-MuiDateRangePickerDay-root {
    background-color: transparent;
  }

  & div.css-1l1wsfz-MuiDateRangePickerDay-root {
    background-color: transparent;
  }

  & div.css-ye6zgh-MuiDateRangePickerDay-root {
    background-color: transparent;
  }

  & div.css-20b7q8-MuiDateRangePickerDay-root {
    background-color: transparent;
  }

  & div.css-18i6itm-MuiDateRangePickerDay-rangeIntervalPreview {
    background-color: ${colors.secondaryColor};
    border: 2px solid transparent;
    border-radius: none;
  }

  & div.css-1dheud2-MuiDateRangePickerDay-rangeIntervalPreview {
    border: 2px solid transparent;
  }

  &
    div.css-j1kj3q-MuiDateRangePickerDay-root:last-of-type.MuiDateRangePickerDay-rangeIntervalDayPreview {
    border-radius: initial;
  }
  &
    div.css-170wqfs-MuiDateRangePickerDay-root:last-of-type.MuiDateRangePickerDay-rangeIntervalDayPreview {
    border-radius: 4px;
    background-color: tomato;
  }
  @media (max-width: 599.95px) {
    &
      div
      > .MuiButton-root.MuiButton-text.MuiButton-textPrimary.MuiButton-sizeMedium.MuiButton-textSizeMedium.MuiButtonBase-root.css-a27fkw-MuiButtonBase-root-MuiButton-root:last-child {
      width: 60vw;
    }

    & div.css-1dj40dz-MuiDateRangePickerDay-root {
      background-color: initial;
    }

    & div.css-n1byp1-MuiDateRangePickerDay-root {
      background-color: initial;
    }
  }
  @media (min-width: 600px) {
    & div.css-193bp28 {
      margin-inline-end: 10px;
    }
  }
`;

export default StyledCalendar;
