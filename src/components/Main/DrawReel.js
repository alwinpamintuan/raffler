import React, { useLayoutEffect, useMemo, useRef } from "react";
import { shufflePreview } from "./shufflePreview";

// The final row stays mounted from the landing through the celebration.
// Only the passing names are decorative. They never select a result.
export default function DrawReel({ participants, winner, drawing, number }) {
  const heading = useRef(null);
  useLayoutEffect(() => {
    const node = heading.current;
    if (winner.name.length > 30 || !node.clientWidth) return;
    // Fit the actual glyphs inside the circle, including wide fallback fonts.
    // Container units keep the chosen proportions when the stage resizes.
    const fit = () => {
      if (!node.isConnected || !node.clientWidth) return;
      node.style.overflowWrap = "normal";
      let low = 6, high = 24;
      while (low < high) {
        const size = Math.ceil((low + high) / 2);
        node.style.setProperty("--letter-size", size + "cqw");
        if (node.scrollWidth <= node.clientWidth && node.offsetHeight <= node.clientWidth * .68) {
          low = size;
        } else {
          high = size - 1;
        }
      }
      node.style.setProperty("--letter-size", low + "cqw");
      node.style.removeProperty("overflow-wrap");
      node.classList.toggle("single-line", node.offsetHeight < parseFloat(getComputedStyle(node).lineHeight) * 1.5);
    };
    fit();
    if (document.fonts?.status === "loading") document.fonts.ready.then(fit);
  }, [winner.name]);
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
          ref={heading}
          className="winner-name"
          aria-label={drawing ? undefined : `${winner.name} wins Draw ${number}`}
        >
          {winner.name}
          <svg className="winner-rays" viewBox="0 0 100 40" aria-hidden="true">
            <path fill="#ffbf69" d="M28 39L2 19L11 10ZM47 31L43 1H57L53 31ZM72 39L89 10L98 19Z" />
          </svg>
        </h2>
      </div>
    </div>
  );
}
