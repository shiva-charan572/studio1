import DashboardClient from './dashboard-client';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function DashboardPage() {
  const cctvFeeds = PlaceHolderImages.filter(img => img.id.startsWith("cctv"));

  return <DashboardClient initialFeeds={cctvFeeds} />;
}
