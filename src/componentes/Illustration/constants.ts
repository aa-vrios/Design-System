import Microsites from './IllustrationSvgs/Microsites';
import Confirmed from './IllustrationSvgs/Confirmed';
import FliyingKite from './IllustrationSvgs/FlyingKite';
import Globalization from './IllustrationSvgs/Globalization';
import HotelBooking from './IllustrationSvgs/HotelBooking';
import Journey from './IllustrationSvgs/Journey';
import Nootebok from './IllustrationSvgs/Notebook';
import OnlinePage from './IllustrationSvgs/OnlinePage';
import Photo from './IllustrationSvgs/Photo';
import Relaxation from './IllustrationSvgs/Relaxation';
import RoadTrip from './IllustrationSvgs/RoadTrip';
import SeeYouSoon from './IllustrationSvgs/SeeYouSoon';
import SetUpWizard from './IllustrationSvgs/SetUpWizard';
import Travelers from './IllustrationSvgs/Travelers';
import Traveling from './IllustrationSvgs/Traveling';
import Trip from './IllustrationSvgs/Trip';
import NoResults from './IllustrationSvgs/NoResults';
import PrintingInvoice from './IllustrationSvgs/PrintingInvoice';
import Error500 from './IllustrationSvgs/Error500';

export const illustrationsRenders = {
  Microsites,
  Confirmed,
  FliyingKite,
  Globalization,
  HotelBooking,
  Journey,
  Nootebok,
  OnlinePage,
  Photo,
  Relaxation,
  RoadTrip,
  SeeYouSoon,
  SetUpWizard,
  Travelers,
  Traveling,
  Trip,
  NoResults,
  PrintingInvoice,
  Error500,
} as const;
export interface ISvgProps {
  width?: number;
  height?: number;
  color?: string | 'primary' | 'secondary';
}
export type IllustrationsNames = keyof typeof illustrationsRenders;
