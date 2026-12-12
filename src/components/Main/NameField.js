import React, { useLayoutEffect, useRef, useState } from "react";

import { shufflePreview } from "./shufflePreview";

// Only measure when the stage resizes. The browser moves each label on
// its own transform, leaving layout and text shaping out of the frame loop.
function NameField({ participants, paused, drawing, celebrating }) {
  const order = React.useMemo(
    () => shufflePreview(participants),
    [participants],
  );
  const field = useRef(null);
  const [box, setBox] = useState({ width: 0, height: 0 });
  const [page, setPage] = useState(0);

  useLayoutEffect(() => {
    if (typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(([{ contentRect }]) => {
      setBox({ width: contentRect.width, height: contentRect.height });
    });
    observer.observe(field.current);
    return () => observer.disconnect();
  }, []);

  const wide = box.width >= 590;
  const capacity = wide
    ? 2 * Math.min(8, Math.max(4, Math.floor(box.height / 58)))
    : 8;
  const count = Math.min(participants.length, capacity);
  const cycle = (event) => {
    if (
      event.target === event.currentTarget &&
      !paused &&
      !drawing &&
      !celebrating &&
      participants.length > capacity
    )
      setPage((value) => value + 1);
  };

  return (
    <div
      ref={field}
      className={`name-field ${drawing ? "gather" : ""}`}
      aria-hidden="true"
    >
      {Array.from({ length: count }, (_, i) => {
        const person = order[(page * capacity + i) % order.length];
        const side = i % 2 ? 1 : -1;
        const row = Math.floor(i / 2);
        const rows = Math.ceil(count / 2);
        // Reserve the middle for the result. Narrow stages use two rows
        // above and below the ring, wide stages use its left and right edges.
        const y = wide
          ? ((row + 0.5) / rows - 0.5) * 0.9 + side * 0.021
          : side * (0.5 - (row < 2 ? 17 : 49) / Math.max(1, box.height));
        const x = wide
          ? side * (0.368 - 0.07 * Math.abs(y) + 0.012 * Math.sin(i * 4))
          : rows % 2 && row === rows - 1
            ? 0
            : row % 2
              ? 0.25
              : -0.25;
        return (
          <div
            className="particle"
            key={i}
            style={{
              "--x": `${x * box.width}px`,
              "--y": `${y * box.height}px`,
              "--delay": `${-i * 1.63}s`,
              "--depth": [0.95, 0.82, 0.78, 1, 0.9, 0.85][i % 6],
            }}
          >
            <div
              className="floater"
              onAnimationIteration={i === 0 ? cycle : undefined}
            >
              <span key={person.id}>{person.name}</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default React.memo(NameField);
