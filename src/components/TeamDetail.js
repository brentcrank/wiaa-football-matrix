import React from 'react';

function TeamDetail({ team }) {
  if (!team) return <div className="p-4">Select a team to view details.</div>;

  return (
    <div className="p-4 border-t">
      <h2 className="text-xl font-bold mb-2">{team.name}</h2>
      <p><strong>Division:</strong> {team.division}</p>
      <p><strong>Record:</strong> {team.record}</p>
      <p><strong>Tier 1 Points:</strong> {team.tier1_points}</p>
      <p><strong>Tier 2 Points:</strong> {team.tier2_points}</p>
      <p><strong>Total PQS:</strong> {team.total_pqs}</p>
      <p><strong>Opponents:</strong> {team.opponents.join(', ')}</p>
    </div>
  );
}

export default TeamDetail;
