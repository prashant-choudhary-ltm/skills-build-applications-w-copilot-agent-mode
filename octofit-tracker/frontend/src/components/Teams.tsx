import { useCallback } from 'react';
import { getJson } from '../api/client.js';
import { CapabilityCard } from './CapabilityCard.js';

type Team = { _id?: string; name: string; members: string[] };
type TeamResponse = { teams: Team[] };

export default function Teams() {
  const loadTeams = useCallback(() => getJson<TeamResponse>('/api/teams'), []);
  return <CapabilityCard
    title="Teams"
    description="Manage teams and members."
    load={loadTeams}
    responseKey="teams"
    emptyMessage="No teams yet."
    renderItem={(team) => `${team.name}${Array.isArray(team.members) && team.members.length ? ` · Members: ${team.members.join(', ')}` : ''}`}
  />;
}
