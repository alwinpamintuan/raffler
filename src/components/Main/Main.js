import React, { useContext } from "react";
import { AppContext } from "../../context/AppContext";
import { ticketTotal } from "../../lib/raffle";
import RaffleButton from "../RaffleButton/RaffleButton";
import DrawReel from "./DrawReel";
import Orbit from "./Orbit";
import NameField from "./NameField";
import Roster from "./Roster";
import Icon from "../Icon";

export default function Main() {
  const { state, dispatch, revealId, reducedMotion, setTab, presenting } =
    useContext(AppContext);
  const [paused, setPaused] = React.useState(false);
  const [checking, setChecking] = React.useState(false);
  const findButton = React.useRef(null);
  const drawing = state.phase === "drawing";
  const winner = state.winners[state.winners.length - 1];
  const count = state.participants.length;
  const ready = count > 0;
  const celebrating = Boolean(
    winner && !drawing && !reducedMotion && winner.id === revealId,
  );
  const result = drawing ? state.draw.winner : winner;
  const showRoster = checking && ready && !drawing;
  React.useEffect(() => {
    if (!ready || drawing) setChecking(false);
  }, [ready, drawing]);
  const closeRoster = () => {
    setChecking(false);
    requestAnimationFrame(() =>
      findButton.current?.focus({ preventScroll: true }),
    );
  };
  const tickets = React.useMemo(
    () => ticketTotal(state.participants),
    [state.participants],
  );
  const weighted = tickets !== count;
  const number = drawing
    ? state.nextDrawNumber
    : winner?.number || state.nextDrawNumber;
  const addNames = () => {
    setTab("entries");
    window.setTimeout(
      () => document.getElementById("participant-names")?.focus(),
      0,
    );
  };
  return (
    <div className={showRoster ? "draw-view checking" : "draw-view"}>
      <section
        id="draw-panel"
        aria-hidden={showRoster || undefined}
        tabIndex={-1}
        aria-label="Live draw"
        className={`draw-panel ${result?.name.length > 30 ? "long-result" : ""} ${paused ? "paused" : ""} ${celebrating ? "celebrating" : ""}`}
      >
        <div className="stage-topline">
          <span className="draw-status">
            {drawing
              ? "Drawing live"
              : winner
                ? "Winner announced"
                : "Live draw"}
          </span>
          <div className="stage-tools">
            {ready && (
              <button
                ref={findButton}
                aria-label="Find your name"
                disabled={drawing}
                onClick={() => setChecking(true)}
              >
                <Icon name="search" />
                <span>Find<span className="find-detail"> your name</span></span>
              </button>
            )}
            {!reducedMotion && (
              <button
                aria-label={
                  paused ? "Resume ambient motion" : "Pause ambient motion"
                }
                onClick={() => setPaused(!paused)}
              >
                <Icon name={paused ? "play" : "pause"} />
              </button>
            )}
          </div>
        </div>
        <div className="stage-scene">
          {ready && (
            <NameField
              participants={state.participants}
              paused={paused || reducedMotion || showRoster}
              drawing={drawing}
              celebrating={celebrating}
            />
          )}
          {drawing && (
            <div className="pool-cloud" aria-hidden="true">
              {Array.from({ length: Math.min(tickets, 64) }, (_, i) => (
                <i
                  key={i}
                  style={{
                    "--angle": `${i * 137.508}deg`,
                    "--radius": `${34 + ((i * 17) % 28)}cqmin`,
                    "--delay": `${(i * 31) % 105}ms`,
                  }}
                />
              ))}
            </div>
          )}
          <div
            className={`stage-content ${drawing ? "is-drawing" : ""}`}
            aria-busy={drawing}
          >
            <Orbit />
            <div className="orbit-center">
              <span className="round-label">
                Draw {String(number).padStart(2, "0")}
              </span>
              {drawing && (
                <strong className="pull-count" aria-hidden="true">
                  {count.toLocaleString()}
                </strong>
              )}
              {result ? (
                <DrawReel
                  key={number}
                  participants={state.participants}
                  winner={result}
                  drawing={drawing}
                  number={number}
                />
              ) : ready ? (
                <h2 className="pool-size">
                  <strong
                    key={count}
                    style={{ "--digits": String(count).length }}
                  >
                    {count.toLocaleString()}
                  </strong>
                  {count === 1 ? "Participant" : "Participants"}
                </h2>
              ) : (
                <h2>
                  Who will
                  <br />
                  win?
                </h2>
              )}
            </div>
          </div>
        </div>
        <div className="stage-bottom">
          {(ready || winner) && (
            <p className="eligible-count">
              {ready ? (
                <>
                  {winner && !drawing && "Eligible now · "}
                  {count.toLocaleString()}{" "}
                  {count === 1 ? "participant" : "participants"}
                  {" · "}
                  {tickets.toLocaleString()}{" "}
                  {tickets === 1 ? "ticket" : "tickets"}
                </>
              ) : (
                "All participants have been drawn."
              )}
            </p>
          )}
          <div className="draw-action">
            {ready || drawing ? (
              <RaffleButton />
            ) : !presenting ? (
              <button className="button primary start-link" onClick={addNames}>
                {winner ? "Add more names" : "Add participants"}
                <Icon name={winner ? "plus" : "arrow"} />
              </button>
            ) : null}
            {!drawing && state.undo && (
              <button
                className="text-button stage-undo"
                onClick={() => dispatch({ type: "UNDO" })}
              >
                <Icon name="undo" />
                Undo last draw
              </button>
            )}
          </div>
        </div>
        {celebrating && (
          <div className="confetti" aria-hidden="true" data-testid="confetti">
            {Array.from({ length: 32 }, (_, index) => (
              <i
                key={index}
                style={{
                  "--x": `${(index * 37) % 100}%`,
                  "--drift": `${((index * 71) % 240) - 120}px`,
                  "--turn": `${index % 2 ? 420 : -360}deg`,
                  "--delay": `${(index % 5) * 35}ms`,
                  "--color": ["#ff5f1b", "#ffffff", "#ffc074"][index % 3],
                }}
              />
            ))}
          </div>
        )}
      </section>
      {ready && (
        <Roster
          participants={state.participants}
          weighted={weighted}
          checking={showRoster}
          onBack={closeRoster}
        />
      )}
    </div>
  );
}
