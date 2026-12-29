import { useCallback } from 'react';
import { getJson } from '../api/client.js';
import { CapabilityCard } from './CapabilityCard.js';

type WorkoutSuggestion = { _id?: string; title: string; reason?: string };
type WorkoutResponse = { suggestions: WorkoutSuggestion[] };

export default function Workouts() {
  const loadWorkouts = useCallback(
    () => getJson<WorkoutResponse>(`/api/workouts/suggestions/${encodeURIComponent('mona@example.com')}`),
    [],
  );
  return <CapabilityCard
    title="Workout suggestions"
    description="Recommend workouts from activity patterns."
    load={loadWorkouts}
    responseKey="suggestions"
    emptyMessage="No workout suggestions available."
    renderItem={(workout) => `${workout.title}${workout.reason ? ` · ${workout.reason}` : ''}`}
  />;
}
