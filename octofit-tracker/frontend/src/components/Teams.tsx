import { CapabilityCard } from './CapabilityCard.js';
export default function Teams() {
  return <CapabilityCard
    title="Teams"
    description="Manage teams and members."
    path="/api/teams"
    responseKey="teams"
    emptyMessage="No teams yet."
    renderItem={(team) => `${team.name}${Array.isArray(team.members) && team.members.length ? ` · Members: ${team.members.join(', ')}` : ''}`}
  />;
}
