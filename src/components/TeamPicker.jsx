import React from "react";
import { useTeam } from "../contexts/TeamContext";

export default function TeamPicker() {
  const { teams, currentTeam, switchTeam } = useTeam();

  return (
    <div className="mb-4">
      <label className="block text-sm mb-2">Active Team</label>
      <select
        value={currentTeam?.id || ""}
        onChange={(e) => switchTeam(e.target.value)}
        className="w-full p-2 border rounded dark:bg-zinc-800"
      >
        {teams.map((t) => (
          <option key={t.id} value={t.id}>
            {t.name}
          </option>
        ))}
      </select>
    </div>
  );
}
