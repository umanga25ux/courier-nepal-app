// frontend/pages/track.tsx
import TrackingTimeline from '../components/TrackingTimeline';
export default function TrackPage() {
  const updates = [{status:'Booked', location:'Kathmandu', updatedBy:'Branch', updatedAt:new Date()}];
  return <TrackingTimeline updates={updates} />;
}
