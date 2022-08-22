import Microsites from './IllustrationSvgs/microsites';
import Confirmed from './IllustrationSvgs/confirmed';
import FliyingKite from './IllustrationSvgs/flyingKite';
import Globalization from './IllustrationSvgs/globalization';
import HotelBooking from './IllustrationSvgs/hotelBooking';
import Journey from './IllustrationSvgs/journey';
import Nootebok from './IllustrationSvgs/notebook';
import OnlinePage from './IllustrationSvgs/onlinePage';
import Photo from './IllustrationSvgs/photo';
import Relaxation from './IllustrationSvgs/relaxation';
import RoadTrip from './IllustrationSvgs/roadTrip';
import SeeYouSoon from './IllustrationSvgs/seeYouSoon';
import SetUpWizard from './IllustrationSvgs/setUpWizard';
import Travelers from './IllustrationSvgs/travelers';
import Traveling from './IllustrationSvgs/traveling';
import Trip from './IllustrationSvgs/trip';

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
} as const;
export interface ISvgProps {
  width?: number;
  height?: number;
  color?: string | 'primary' | 'secondary';
}
export type IllustrationsNames = keyof typeof illustrationsRenders;
