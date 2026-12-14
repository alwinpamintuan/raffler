import React, { useContext, useEffect, useMemo, useState } from "react";
import { AppContext } from "../../context/AppContext";
import {
  createId,
  previewImport,
  mergeParticipants,
  MAX_TICKETS,
  nameKey,
  ticketTotal,
  validateTickets,
} from "../../lib/raffle";
import Icon from "../Icon";
import { ConfirmDialog } from "../Dialog";
import ImportDialog from "../ImportDialog";
function ParticipantRow({
  participant,
  onUpdate,
  onRemove,
  disabled,
  showTickets,
  position,
  total,
}) {
  const [name, setName] = useState(participant.name),
    [tickets, setTickets] = useState(String(participant.tickets));
  useEffect(() => {
    setName(participant.name);
    setTickets(String(participant.tickets));
  }, [participant.name, participant.tickets]);
  const commitName = () => {
    if (name.trim() === participant.name) {
      setName(participant.name);
      return;
    }
    if (
      !onUpdate({
        ...participant,
        name: name.trim(),
      })
    )
      setName(participant.name);
  };
  const commitTickets = () => {
    try {
      const value = validateTickets(tickets);
      if (
        value !== participant.tickets &&
        !onUpdate({
          ...participant,
          tickets: value,
        })
      )
        setTickets(String(participant.tickets));
      else setTickets(String(value));
    } catch {
      onUpdate(
        null,
        `Tickets for ${participant.name} must be a whole number from 1 to ${MAX_TICKETS.toLocaleString()}.`,
      );
      setTickets(String(participant.tickets));
    }
  };
  return (
    <li className="participant-row" style={{ top: position * rowHeight }}
      aria-posinset={position + 1} aria-setsize={total}>
      <input
        aria-label={`Name for ${participant.name}`}
        value={name}
        disabled={disabled}
        onChange={(event) => setName(event.target.value)}
        onBlur={commitName}
        onKeyDown={(event) => {
          if (event.key === "Enter") event.currentTarget.blur();
        }}
      />
      {showTickets && (
        <input
          type="number"
          min="1"
          max={MAX_TICKETS}
          step="1"
          aria-label={`Tickets for ${participant.name}`}
          value={tickets}
          disabled={disabled}
          onChange={(event) => setTickets(event.target.value)}
          onBlur={commitTickets}
          onKeyDown={(event) => {
            if (event.key === "Enter") event.currentTarget.blur();
          }}
        />
      )}
      <button
        className="icon-button"
        disabled={disabled}
        aria-label={`Remove ${participant.name}`}
        onClick={() => onRemove(participant.id)}
      >
        <Icon name="close" />
      </button>
    </li>
  );
}
const rowHeight = 48;
const buffer = 8;

function ParticipantList({ people, ...rowProps }) {
  const [first, setFirst] = useState(0);
  const [focused, setFocused] = useState(null);
  const start = Math.max(0, Math.min(first, people.length - 7) - buffer);
  const end = Math.min(people.length, start + 7 + 2 * buffer);
  const positions = Array.from({ length: end - start }, (_, i) => start + i);

  // Keep an active input mounted during a scroll so its blur still commits.
  if (focused !== null && focused < people.length) {
    if (focused < start) positions.unshift(focused);
    if (focused >= end) positions.push(focused);
  }

  return (
    <div className="participant-scroll"
      onScroll={(event) => setFirst(Math.floor(event.currentTarget.scrollTop / rowHeight))}
      onFocus={(event) => {
        const row = event.target.closest("li");
        if (row) setFocused(Number(row.getAttribute("aria-posinset")) - 1);
      }}
      onBlur={() => setFocused(null)}
    >
      <ul className={`participant-list ${rowProps.showTickets ? "editing-tickets" : ""}`}
        style={{ height: people.length * rowHeight, "--row-height": `${rowHeight}px` }}
      >
        {positions.map((index) => (
          <ParticipantRow
            key={people[index].id}
            position={index}
            total={people.length}
            participant={people[index]}
            {...rowProps}
          />
        ))}
      </ul>
    </div>
  );
}

export default function Sidebar() {
  const { state, dispatch, tab, setTab } = useContext(AppContext);
  const [query, setQuery] = useState(""),
    [modal, setModal] = useState(null),
    [text, setText] = useState(""),
    [mode, setMode] = useState("unique"),
    [showTickets, setShowTickets] = useState(false);
  const preview = useMemo(() => {
    try {
      const result = previewImport(text, "text", mode);
      const existingNames = new Set(
        state.participants.map((person) => nameKey(person.name)),
      );
      return {
        ...result,
        combined: mergeParticipants(
          state.participants,
          result.participants,
          mode,
        ),
        duplicates:
          result.duplicates +
          result.participants.filter((person) =>
            existingNames.has(nameKey(person.name)),
          ).length,
      };
    } catch (error) {
      return {
        error: error.message,
        participants: [],
      };
    }
  }, [text, mode, state.participants]);
  const addNames = (event) => {
    event.preventDefault();
    if (locked || preview.error || !preview.participants.length) return;
    dispatch({
      type: "PARTICIPANTS",
      participants: preview.combined,
    });
    setText("");
    setQuery("");
  };
  const locked = state.phase === "drawing";
  const filtered = useMemo(() => {
    const term = nameKey(query);
    return term
      ? state.participants.filter((item) => nameKey(item.name).includes(term))
      : state.participants;
  }, [query, state.participants]);
  useEffect(() => {
    if (!state.participants.length) setQuery("");
  }, [state.participants.length]);
  const update = (participant, message) => {
    if (!participant) {
      dispatch({
        type: "NOTICE",
        message,
      });
      return false;
    }
    if (!participant.name) {
      dispatch({
        type: "NOTICE",
        message: "Every participant needs a name.",
      });
      return false;
    }
    if (
      state.participants.some(
        (item) =>
          item.id !== participant.id &&
          nameKey(item.name) === nameKey(participant.name),
      )
    ) {
      dispatch({
        type: "NOTICE",
        message:
          "That name is already in the pool. Increase their tickets to add chances.",
      });
      return false;
    }
    const participants = state.participants.map((item) =>
      item.id === participant.id ? participant : item,
    );
    if (ticketTotal(participants) > MAX_TICKETS) {
      dispatch({
        type: "NOTICE",
        message: `The raffle limit is ${MAX_TICKETS.toLocaleString()} tickets.`,
      });
      return false;
    }
    dispatch({
      type: "PARTICIPANTS",
      participants,
    });
    return true;
  };
  return (
    <section
      id="entries-panel"
      tabIndex={-1}
      role="tabpanel"
      aria-labelledby="names-heading"
      className={`entries-panel ${tab === "entries" ? "mobile-active" : ""}`}
    >
      <div className="entries-heading">
        <h2 id="names-heading">
          Participants
          {state.participants.length > 0 && <span>{state.participants.length.toLocaleString()}</span>}
        </h2>
        {!state.participants.length && !state.winners.length && (
          <button
            className="text-button sample-button"
            disabled={locked}
            onClick={() =>
              dispatch({
                type: "PARTICIPANTS",
                participants: [
                  "Maria Santos",
                  "Juan Cruz",
                  "Ana Reyes",
                  "Paolo Garcia",
                  "Bea Torres",
                  "Miguel Ramos",
                ].map((name) => ({
                  id: createId(),
                  name,
                  tickets: 1,
                })),
              })
            }
          >
            Load sample names
          </button>
        )}
      </div>
      <form onSubmit={addNames}>
        <label className="visually-hidden" htmlFor="participant-names">
          Names
        </label>
        <textarea
          id="participant-names"
          value={text}
          onChange={(event) => setText(event.target.value)}
          rows={5}
          disabled={locked}
          placeholder={"Maria Santos\nJuan Cruz\nAna Reyes"}
          aria-describedby="names-preview"
        />
        <div id="names-preview" className="inline-preview" aria-live="polite">
          {!text.trim() ? (
            "One name per line."
          ) : preview.error ? (
            <p className="form-error" role="alert">
              {preview.error}
            </p>
          ) : preview.duplicates ? (
            <p>
              {preview.duplicates} repeated {preview.duplicates === 1 ? "name" : "names"}{" "}
              {mode === "unique" ? "ignored" : "combined"}
            </p>
          ) : (
            <p>
              {preview.participants.length.toLocaleString()}{" "}
              {preview.participants.length === 1 ? "name" : "names"} to add
            </p>
          )}
        </div>
        <div className="entry-add-actions">
          <button
            className="button secondary"
            type="submit"
            disabled={
              locked || Boolean(preview.error) || !preview.participants.length
            }
          >
            <Icon name="plus" />
            Add names
          </button>
          <button
            className="text-button"
            type="button"
            disabled={locked}
            onClick={() => setModal("import")}
          >
            <Icon name="upload" />
            Import file
          </button>
        </div>
        <details className="entry-options">
          <summary>Entry options</summary>
          <fieldset className="simple-options" disabled={locked}>
            <legend className="visually-hidden">Repeated names</legend>
            <label className="checkbox-label">
              <input
                type="radio"
                name="inline-duplicates"
                checked={mode === "unique"}
                onChange={() => setMode("unique")}
              />
              <span>
                One ticket per name<small>Ignore repeated names.</small>
              </span>
            </label>
            <label className="checkbox-label">
              <input
                type="radio"
                name="inline-duplicates"
                checked={mode === "tickets"}
                onChange={() => setMode("tickets")}
              />
              <span>
                Combine repeats into tickets
                <small>Each repeat adds a chance.</small>
              </span>
            </label>
          </fieldset>
        </details>
      </form>
      <details className="draw-settings">
        <summary>Draw options</summary>
        <label className="field-label" htmlFor="removal-policy">
          After a win
          <select
            id="removal-policy"
            value={state.settings.removal}
            disabled={locked}
            onChange={(event) =>
              dispatch({
                type: "SETTINGS",
                settings: {
                  removal: event.target.value,
                },
              })
            }
          >
            <option value="participant">
              Remove participant &amp; all tickets
            </option>
            <option value="ticket">Remove the winning ticket only</option>
            <option value="keep">Keep all tickets in the pool</option>
          </select>
        </label>
        <p className="hint">
          {state.settings.removal === "participant"
            ? "Each participant can win once."
            : state.settings.removal === "ticket"
              ? "Remaining tickets can win again."
              : "Repeat winners are possible."}
        </p>
        <label className="checkbox-label">
          <input
            type="checkbox"
            checked={state.settings.instant}
            disabled={locked}
            onChange={(event) =>
              dispatch({
                type: "SETTINGS",
                settings: {
                  instant: event.target.checked,
                },
              })
            }
          />
          <span>
            Instant reveal<small>Skip the draw animation.</small>
          </span>
        </label>
      </details>
      {state.participants.length > 0 && (
        <div className="entry-list">
          <div className="list-toolbar">
            <h3>{query ? `${filtered.length} matching` : "Entry list"}</h3>
            <button
              className="text-button"
              aria-pressed={showTickets}
              disabled={locked}
              onClick={() => setShowTickets(!showTickets)}
            >
              Edit tickets
            </button>
          </div>
          <div className="search-field">
            <Icon name="search" />
            <input
              type="search"
              aria-label="Search participants"
              placeholder="Find a name"
              value={query}
              disabled={locked}
              onChange={(event) => setQuery(event.target.value)}
            />
          </div>
          {showTickets && (
            <div className="participant-labels">
              <span>Name</span>
              <span>Tickets</span>
              <span />
            </div>
          )}
          {filtered.length === 0 ? (
            <p className="list-empty">
              No names match “{query}”. Everyone is still eligible.
            </p>
          ) : (
            <ParticipantList
              key={query}
              people={filtered}
              disabled={locked}
              showTickets={showTickets}
              onUpdate={update}
              onRemove={(id) =>
                dispatch({
                  type: "PARTICIPANTS",
                  participants: state.participants.filter((item) => item.id !== id),
                })
              }
            />
          )}
          <button
            className="text-button clear-entries"
            disabled={locked}
            onClick={() => setModal("clear")}
          >
            <Icon name="trash" />
            Clear all names
          </button>
        </div>
      )}
      {state.participants.length > 0 && (
        <button
          className="button primary mobile-draw-link"
          disabled={locked}
          onClick={() => {
            setTab("draw");
            window.requestAnimationFrame(() => {
              document.getElementById("draw-tab")?.focus();
            });
          }}
        >
          Go to draw
          <Icon name="arrow" />
        </button>
      )}
      {modal === "import" && <ImportDialog onClose={() => setModal(null)} />}
      {modal === "clear" && (
        <ConfirmDialog
          title="Clear all names?"
          message="This removes the eligible names and Undo. Winner history and saved sessions stay available."
          confirmLabel="Clear names"
          onConfirm={() =>
            dispatch({
              type: "PARTICIPANTS",
              participants: [],
            })
          }
          onClose={() => setModal(null)}
        />
      )}
    </section>
  );
}
