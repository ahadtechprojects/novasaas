import React, { createContext, useContext, useEffect, useState } from "react";
import { supabase } from "../utils/supabaseClient";
import { logAudit } from "../utils/auditLog";

const TeamContext = createContext();

export function TeamProvider({ children }) {
  const [teams, setTeams] = useState([]);
  const [currentTeam, setCurrentTeam] = useState(null);

  useEffect(() => {
    const fetchTeams = async () => {
      const { data, error } = await supabase.from("teams").select("*");
      if (!error && data) {
        setTeams(data);
        if (!currentTeam && data.length > 0) {
          setCurrentTeam(data[0]);
        }
      }
    };
    fetchTeams();
  }, []);

  const switchTeam = (teamId) => {
    const team = teams.find((t) => t.id === teamId);
    setCurrentTeam(team);
    logAudit("switch_team", { teamId });
  };

  return (
    <TeamContext.Provider value={{ teams, currentTeam, switchTeam }}>
      {children}
    </TeamContext.Provider>
  );
}

export const useTeam = () => useContext(TeamContext);
