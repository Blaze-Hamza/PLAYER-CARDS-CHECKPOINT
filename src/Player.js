import React from "react";
import "./Player.css";

function Player({
  name = "Unknown Player",
  team = "Free Agent",
  nationality = "N/A",
  jerseyNumber = 0,
  age = 0,
  image = "https://via.placeholder.com/300x300?text=No+Image",
  stats = {
    pace: 50,
    shooting: 50,
    passing: 50,
    dribbling: 50,
    defending: 50,
    physical: 50,
  },
}) {
  const overall = Math.round(
    (stats.pace +
      stats.shooting +
      stats.passing +
      stats.dribbling +
      stats.defending +
      stats.physical) /
      6,
  );

  return (
    <div className="fifa-card-scene">
      <div className="fifa-card-flip">
        {/* FRONT */}
        <div className="fifa-card fifa-front">
          <div className="fifa-card-glow"></div>

          <div className="fifa-card-top">
            <div className="fifa-ovr-wrap">
              <span className="fifa-ovr">{overall}</span>
              <span className="fifa-pos">#{jerseyNumber}</span>
            </div>
            <div className="fifa-age">{age}</div>
          </div>

          <div className="fifa-card-image-wrap">
            <img src={image} alt={name} className="fifa-card-image" />
          </div>

          <div className="fifa-card-body">
            <h2 className="fifa-name">{name}</h2>
            <p className="fifa-team">{team}</p>

            <div className="fifa-divider"></div>

            <div className="fifa-nationality">
              <span className="fifa-label">Nationality</span>
              <span className="fifa-value">{nationality}</span>
            </div>
          </div>

          <div className="fifa-card-shine"></div>
          <span className="fifa-flip-hint">Hover to see stats</span>
        </div>

        {/* BACK */}
        <div className="fifa-card fifa-back">
          <div className="fifa-card-glow"></div>

          <h3 className="fifa-back-name">{name}</h3>
          <p className="fifa-back-ovr">OVR {overall}</p>

          <div className="fifa-stats-list">
            <StatRow label="PAC" value={stats.pace} />
            <StatRow label="SHO" value={stats.shooting} />
            <StatRow label="PAS" value={stats.passing} />
            <StatRow label="DRI" value={stats.dribbling} />
            <StatRow label="DEF" value={stats.defending} />
            <StatRow label="PHY" value={stats.physical} />
          </div>

          <div className="fifa-divider"></div>

          <div className="fifa-nationality">
            <span className="fifa-label">Club</span>
            <span className="fifa-value">{team}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatRow({ label, value }) {
  return (
    <div className="stat-row">
      <span className="stat-label">{label}</span>

      <div className="stat-bar-track">
        <div className="stat-bar-fill" style={{ width: `${value}%` }}></div>
      </div>

      <span className="stat-value">{value}</span>
    </div>
  );
}

export default Player;
