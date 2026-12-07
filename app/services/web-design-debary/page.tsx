import CityLanding, { cityMetadata } from '@/components/CityLanding';
import { cities } from '@/lib/cities';

const city = cities['debary'];

export const metadata = cityMetadata(city);

export default function WebDesignDebary() {
  return <CityLanding city={city} />;
}
