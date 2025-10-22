import React, { useState } from 'react';
import TeamList from '../components/TeamList';
import TeamDetail from '../components/TeamDetail';
import ScenarioGenerator from '../components/ScenarioGenerator';

function Dashboard() {
  const [selectedTeam, setSelectedTeam] = useState(null);

  return (
    <div className="max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold text-center my-6">WIAA Football Matrix Dashboard</h1>
      <TeamList onSelectTeam={setSelectedTeam} />
      <TeamDetail team={selectedTeam} />
      <ScenarioGenerator />
    </div>
  );
}

export default Dashboard;
