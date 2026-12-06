import CityLanding, { cityMetadata } from '@/components/CityLanding';
import { cities } from '@/lib/cities';

const city = cities['south-daytona'];

export const metadata = cityMetadata(city);

export default function WebDesignSouthDaytona() {
  return <CityLanding city={city} />;
}
