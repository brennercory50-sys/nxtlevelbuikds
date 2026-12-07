import CityLanding, { cityMetadata } from '@/components/CityLanding';
import { cities } from '@/lib/cities';

const city = cities['orange-city'];

export const metadata = cityMetadata(city);

export default function WebDesignOrangeCity() {
  return <CityLanding city={city} />;
}
