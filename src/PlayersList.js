import React from "react";
import Player from "./Player";
import players from "./players";
import "./PlayersList.css";

function PlayersList() {
  return (
    <div className="players-list">
      {players.map((player) => (
        <Player key={player.id} {...player} />
      ))}
    </div>
  );
}

export default PlayersList;
