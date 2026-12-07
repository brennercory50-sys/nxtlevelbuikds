import CityLanding, { cityMetadata } from '@/components/CityLanding';
import { cities } from '@/lib/cities';

const city = cities['holly-hill'];

export const metadata = cityMetadata(city);

export default function WebDesignHollyHill() {
  return <CityLanding city={city} />;
}
