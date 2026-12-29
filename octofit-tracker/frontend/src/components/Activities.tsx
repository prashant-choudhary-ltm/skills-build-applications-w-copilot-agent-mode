import { useCallback } from 'react';
import { getJson } from '../api/client.js';
import { CapabilityCard } from './CapabilityCard.js';

type Activity = { _id?: string; type: string; minutes: number; points: number };
type ActivityResponse = { activities: Activity[] };

export default function Activities() {
  const loadActivities = useCallback(() => getJson<ActivityResponse>('/api/activities'), []);
  return <CapabilityCard
    title="Activities"
    description="Track student activity minutes and points."
    load={loadActivities}
    responseKey="activities"
    emptyMessage="No activities yet."
    renderItem={(activity) => `${activity.type} · ${activity.minutes} minutes · ${activity.points} points`}
  />;
}
