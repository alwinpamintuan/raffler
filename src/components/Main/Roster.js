import React, { useState } from "react";
import { nameKey } from "../../lib/raffle";
import Icon from "../Icon";

const PAGE_SIZE = 100;

// Keep the public list independent of the editor's search and paging.
function Roster({ participants, weighted, checking, onBack }) {
  const search = React.useRef(null);
  React.useEffect(() => {
    if (checking) search.current.focus({ preventScroll: true });
  }, [checking]);
  const [query, setSearch] = useState("");
  const [page, setPage] = useState(0);
  const setQuery = (value) => {
    setPage(0);
    setSearch(value);
  };
  const term = nameKey(query);
  const matches = term
    ? participants.filter((person) => nameKey(person.name).includes(term))
    : participants;

  const last = Math.max(0, Math.ceil(matches.length / PAGE_SIZE) - 1);
  const current = Math.min(page, last);
  const start = current * PAGE_SIZE;
  const end = Math.min(start + PAGE_SIZE, matches.length);

  const back = () => {
    setQuery("");
    onBack();
  };
  return (
    <section
      onKeyDown={(event) => {
        if (checking && event.key === "Escape") {
          event.preventDefault();
          event.stopPropagation();
          back();
        }
      }}
      className="roster"
      aria-label="Eligible participants"
    >
      <div className="roster-tools">
        <h2>
          In the draw <span>{participants.length.toLocaleString()}</span>
        </h2>
        <label className="search-field">
          <Icon name="search" />
          <input
            ref={search}
            id="roster-search"
            type="search"
            aria-label="Check your name"
            placeholder="Check your name"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </label>
        {checking ? (
          <button className="text-button back-draw" onClick={back}>
            <Icon name="undo" />
            Back to draw
          </button>
        ) : (
          <a href="#draw-panel" aria-label="Back to draw">
            <Icon name="arrow" />
          </a>
        )}
      </div>
      {term && (
        <div role="status" className="roster-filter">
          {matches.length
            ? `${matches.length} eligible ${matches.length === 1 ? "match" : "matches"}`
            : "No eligible participants match."}
          <button className="text-button" onClick={() => setQuery("")}>
            Show all
          </button>
        </div>
      )}
      <ul
        key={JSON.stringify([term, current])}
        className="name-wall"
        tabIndex={0}
        aria-label="Eligible names"
      >
        {matches.slice(start, end).map(({ id, name, tickets }) => (
          <li key={id}>
            <Icon name="check" />
            <span>{name}</span>
            {weighted && (
              <small>
                {tickets} {tickets === 1 ? "ticket" : "tickets"}
              </small>
            )}
          </li>
        ))}
      </ul>
      {last > 0 && (
        <nav className="roster-pages" aria-label="Roster pages">
          <button
            className="text-button"
            disabled={!current}
            onClick={() => setPage(current - 1)}
          >
            Previous
          </button>
          <span role="status">
            {(start + 1).toLocaleString()}–{end.toLocaleString()} of{" "}
            {matches.length.toLocaleString()}
          </span>
          <button
            className="text-button"
            disabled={current === last}
            onClick={() => setPage(current + 1)}
          >
            Next
          </button>
        </nav>
      )}
    </section>
  );
}

export default React.memo(Roster);
