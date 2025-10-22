import React, { useState, useEffect } from 'react';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../firebase';

function TeamList({ onSelectTeam }) {
  const [teams, setTeams] = useState([]);
  const [divisionFilter, setDivisionFilter] = useState('');
  const [search, setSearch] = useState('');

  useEffect(() => {
    const fetchTeams = async () => {
      const querySnapshot = await getDocs(collection(db, "teams"));
      const teamData = querySnapshot.docs.map(doc => doc.data());
      setTeams(teamData);
    };
    fetchTeams();
  }, []);

  const filteredTeams = teams.filter(team =>
    (divisionFilter === '' || team.division === parseInt(divisionFilter)) &&
    team.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-4">
      <div className="mb-4 flex gap-4">
        <select value={divisionFilter} onChange={e => setDivisionFilter(e.target.value)} className="border p-2">
          <option value="">All Divisions</option>
          {[1,2,3,4,5,6,7].map(div => (
            <option key={div} value={div}>Division {div}</option>
          ))}
        </select>
        <input type="text" placeholder="Search team..." value={search} onChange={e => setSearch(e.target.value)} className="border p-2" />
      </div>
      <table className="table-auto w-full border">
        <thead>
          <tr className="bg-gray-200">
            <th className="p-2 border">Team</th>
            <th className="p-2 border">Division</th>
            <th className="p-2 border">Tier 1</th>
            <th className="p-2 border">Tier 2</th>
            <th className="p-2 border">Total PQS</th>
          </tr>
        </thead>
        <tbody>
          {filteredTeams.map(team => (
            <tr key={team.name} className="hover:bg-gray-100 cursor-pointer" onClick={() => onSelectTeam(team)}>
              <td className="p-2 border">{team.name}</td>
              <td className="p-2 border">{team.division}</td>
              <td className="p-2 border">{team.tier1_points}</td>
              <td className="p-2 border">{team.tier2_points}</td>
              <td className="p-2 border">{team.total_pqs}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default TeamList;
