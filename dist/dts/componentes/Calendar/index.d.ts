/// <reference types="react" />
import { Dayjs } from 'dayjs';
import { DateRange } from '@mui/x-date-pickers-pro';
interface ICalendar {
  actions?: Array<'clear' | 'accept' | 'cancel' | 'today' | 'disabled'>;
  startDate?: Dayjs | null;
  endDate?: Dayjs | null;
  blockedDays?: string[];
  onChange?: (e: DateRange<Dayjs>) => void;
  handleClose: (value: boolean) => void;
}
export default function Calendar({
  actions,
  startDate,
  endDate,
  blockedDays,
  onChange,
  handleClose,
}: ICalendar): JSX.Element;
export {};
