import React, { useMemo } from "react";
import { shufflePreview } from "./shufflePreview";

// The final row stays mounted from the landing through the celebration.
// Only the passing names are decorative. They never select a result.
export default function DrawReel({ participants, winner, drawing, number }) {
  const passing = useMemo(() => {
    if (!drawing || participants.length < 2) return [];
    const order = shufflePreview(participants);
    // Avoid showing the winning name twice in succession.
    if (order[0].id === winner.id) [order[0], order[1]] = [order[1], order[0]];
    const length = Math.min(15, order.length * 2 + 1);
    return Array.from(
      { length },
      (_, i) => order[(length - 1 - i) % order.length],
    );
  }, [participants, drawing, winner]);

  return (
    <div className="reel-window" aria-hidden={drawing || undefined}>
      <div className="reel-strip" style={{ "--rows": passing.length }}>
        {passing.length > 0 && (
          <div className="passing-names" aria-hidden="true">
            {passing.map((person, i) => (
              <span key={i}>{person.name}</span>
            ))}
          </div>
        )}
        <h2
          key="result"
          className="winner-name"
          style={{
            "--name-length": Math.max(7, Math.min(15, winner.name.length)),
          }}
        >
          {winner.name}
          {!drawing && (
            <span className="visually-hidden"> wins Draw {number}</span>
          )}
        </h2>
      </div>
    </div>
  );
}
