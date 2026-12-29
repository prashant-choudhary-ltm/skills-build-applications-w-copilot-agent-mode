import { useCallback } from 'react';
import { getJson } from '../api/client.js';
import { CapabilityCard } from './CapabilityCard.js';

type LeaderboardEntry = { _id?: string; rank: number; teamName: string; totalPoints: number };
type LeaderboardResponse = { leaderboard: LeaderboardEntry[] };

export default function Leaderboard() {
  const loadLeaderboard = useCallback(() => getJson<LeaderboardResponse>('/api/leaderboard'), []);
  return <CapabilityCard
    title="Leaderboard"
    description="Compare team point totals."
    load={loadLeaderboard}
    responseKey="leaderboard"
    emptyMessage="No leaderboard rankings yet."
    renderItem={(entry) => `#${entry.rank} ${entry.teamName} · ${entry.totalPoints} points`}
  />;
}
