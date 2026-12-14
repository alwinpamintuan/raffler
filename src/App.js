import React, { useContext, useEffect, useRef, useState } from "react";
import { AppContext, AppContextProvider } from "./context/AppContext";
import Sidebar from "./components/Sidebar/Sidebar";
import Main from "./components/Main/Main";
import Winners from "./components/Winners";
import SessionDialog, { SaveDialog } from "./components/SessionDialog";
import { ConfirmDialog } from "./components/Dialog";
import { Signature } from "./components/Signature/Signature";
import Icon from "./components/Icon";
import emblem from "./assets/raffler-mark.svg";
import "./App.css";
function Raffler() {
  const {
    state,
    dispatch,
    tab,
    setTab,
    presenting,
    setPresenting,
    sessions,
    announcement,
  } = useContext(AppContext);
  const [activeSection, setActiveSection] = useState("draw-panel");
  const [modal, setModal] = useState(null),
    [fullscreen, setFullscreen] = useState(false);
  const presentRef = useRef(null),
    fullscreenRef = useRef(null),
    tabRefs = useRef({});
  const saved = state.savedId && !state.dirty;
  const locked = state.phase === "drawing";
  useEffect(() => {
    const key = (event) => {
      if (event.key === "Escape" && !modal) {
        if (presenting) window.setTimeout(() => presentRef.current?.focus(), 0);
        setPresenting(false);
        if (document.fullscreenElement)
          document.exitFullscreen?.().catch(() => {});
      }
    };
    const change = () => {
      setFullscreen(Boolean(document.fullscreenElement));
      if (!document.fullscreenElement) {
        setPresenting(false);
        if (presenting) window.setTimeout(() => presentRef.current?.focus(), 0);
      }
    };
    document.addEventListener("keydown", key);
    document.addEventListener("fullscreenchange", change);
    return () => {
      document.removeEventListener("keydown", key);
      document.removeEventListener("fullscreenchange", change);
    };
  }, [setPresenting, modal, presenting]);
  useEffect(() => {
    if (presenting) fullscreenRef.current?.focus();
  }, [presenting]);
  useEffect(() => {
    if (state.phase === "drawing") setActiveSection("draw-panel");
    if (state.phase === "drawing")
      document.getElementById("draw-panel")?.scrollIntoView?.({
        block: "nearest",
      });
  }, [state.phase]);
  useEffect(() => {
    setActiveSection(tab === "entries" ? "entries-panel" : "draw-panel");
  }, [tab]);
  const togglePresentation = () => {
    setPresenting(!presenting);
    setTab("draw");
    if (presenting) {
      if (document.fullscreenElement)
        document.exitFullscreen?.().catch(() => {});
      window.setTimeout(() => presentRef.current?.focus(), 0);
    }
  };
  const toggleFullscreen = async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else if (document.documentElement.requestFullscreen)
        await document.documentElement.requestFullscreen();
      else
        dispatch({
          type: "NOTICE",
          message:
            "Fullscreen is unavailable in this browser. Presentation mode is still ready.",
        });
    } catch {
      dispatch({
        type: "NOTICE",
        message: "Fullscreen was blocked. Presentation mode is still ready.",
      });
    }
  };
  const selectTab = (key, focus = false) => {
    setTab(key);
    if (focus) tabRefs.current[key]?.focus();
  };
  const tabs = [
    ["draw", "Draw"],
    ["entries", "Participants"],
  ];
  const navigateTo = (section) => {
    setTab(section === "entries-panel" ? "entries" : "draw");
    window.setTimeout(() => {
      setActiveSection(section);
      const target = document.getElementById(section);
      target?.focus({ preventScroll: true });
      target?.scrollIntoView?.({ block: "nearest" });
    }, 0);
  };
  const openRaffleDialog = (event, kind) => {
    const menu = event.currentTarget.closest("details");
    menu.open = false;
    menu.querySelector("summary").focus();
    setModal(kind);
  };
  return (
    <div className={`app ${presenting ? "presentation" : ""}`}>
      <a href="#workspace" className="skip-link">
        Skip to raffle
      </a>
      <header className="app-header">
        <a
          href={process.env.PUBLIC_URL + "/"}
          className="wordmark"
          aria-label="Raffler home"
        >
          <img src={emblem} alt="" width="44" height="44" />
          <span>RAFFLER</span>
        </a>
        <div className="toolbar">
          {!presenting && (
            <button
              className="button masthead-save"
              disabled={locked}
              onClick={() => setModal("save")}
            >
              <Icon name={saved ? "check" : "save"} />
              {saved ? "Saved" : "Save"}
            </button>
          )}
          <button
            ref={presentRef}
            className="button navy"
            onClick={togglePresentation}
          >
            <Icon name={presenting ? "close" : "screen"} />
            {presenting ? "Exit presentation" : "Present"}
          </button>
          {presenting && (
            <button
              ref={fullscreenRef}
              className="button masthead-save"
              onClick={toggleFullscreen}
            >
              <Icon name="expand" />
              {fullscreen ? "Exit fullscreen" : "Fullscreen"}
            </button>
          )}
        </div>
        <div className="masthead-start">
          {!presenting && (
            <details className="raffle-menu">
              <summary><span className="visually-hidden">Raffle</span></summary>
              <div className="raffle-menu-items">
                <button
                  disabled={locked}
                  onClick={(event) => openRaffleDialog(event, "sessions")}
                >
                  Saved sessions <span>{sessions.length}</span>
                </button>
                <button
                  disabled={locked}
                  onClick={(event) => openRaffleDialog(event, "new")}
                >
                  New raffle
                </button>
              </div>
            </details>
          )}
        </div>
      </header>
      {!presenting && (
        <div className="section-bar">
          <nav className="app-nav" aria-label="Raffle navigation">
            <div className="app-nav-inner" data-section={activeSection}>
              <a
                href="#draw-panel"
                aria-current={
                  activeSection === "draw-panel" ? "location" : undefined
                }
                onClick={(event) => {
                  event.preventDefault();
                  navigateTo("draw-panel");
                }}
              >
                Live draw
              </a>
              <a
                href="#entries-panel"
                aria-current={
                  activeSection === "entries-panel" ? "location" : undefined
                }
                onClick={(event) => {
                  event.preventDefault();
                  navigateTo("entries-panel");
                }}
              >
                Participants
              </a>
              <a
                href="#winners-panel"
                aria-current={
                  activeSection === "winners-panel" ? "location" : undefined
                }
                onClick={(event) => {
                  event.preventDefault();
                  navigateTo("winners-panel");
                }}
              >
                Winners
              </a>
              <i className="nav-line" aria-hidden="true" />
            </div>
          </nav>
          <nav
            className="mobile-tabs"
            role="tablist"
            aria-label="Raffle sections"
          >
            {tabs.map(([key, label], index) => (
              <button
                key={key}
                ref={(element) => {
                  tabRefs.current[key] = element;
                }}
                id={`${key}-tab`}
                role="tab"
                aria-controls={
                  key === "draw" ? "stage-workspace" : "entries-panel"
                }
                aria-selected={tab === key}
                tabIndex={tab === key ? 0 : -1}
                onClick={() => selectTab(key)}
                onKeyDown={(event) => {
                  if (
                    ["ArrowRight", "ArrowLeft", "Home", "End"].includes(
                      event.key,
                    )
                  ) {
                    event.preventDefault();
                    selectTab(
                      tabs[
                        event.key === "Home"
                          ? 0
                          : event.key === "End"
                            ? 1
                            : (index + 1) % 2
                      ][0],
                      true,
                    );
                  }
                }}
              >
                {label}
              </button>
            ))}
          </nav>
          <div className={state.dirty || state.savedId ? "session-info" : "visually-hidden"}>
            <h1 title={state.sessionName}>{state.sessionName || "Untitled raffle"}</h1>
            {state.dirty && (
              <span className="unsaved" role="img" aria-label="Unsaved changes" title="Unsaved changes" />
            )}
          </div>
        </div>
      )}
      <main id="workspace" tabIndex={-1}>
        <div className="workspace-grid">
          <div
            id="stage-workspace"
            className={`stage-workspace ${tab === "draw" ? "mobile-active" : ""}`}
            role="tabpanel"
            aria-labelledby="draw-tab"
            aria-label="Draw and results"
          >
            <Main key={`${state.workspaceId}-draw`} />
            {!presenting && <Winners key={`${state.workspaceId}-winners`} />}
          </div>
          {!presenting && <Sidebar key={`${state.workspaceId}-entries`} />}
        </div>
      </main>
      <Signature />
      <div
        className="visually-hidden"
        role="status"
        aria-live="polite"
        aria-atomic="true"
      >
        {announcement}
      </div>
      <div
        className="notice-wrap"
        role="status"
        aria-live="polite"
        aria-atomic="true"
      >
        {state.notice && (
          <div className="notice">
            <Icon name="ticket" />
            <span>{state.notice}</span>
            <button
              className="icon-button"
              aria-label="Dismiss notification"
              disabled={locked}
              onClick={() =>
                dispatch({
                  type: "NOTICE",
                  message: "",
                })
              }
            >
              <Icon name="close" />
            </button>
          </div>
        )}
      </div>
      {modal === "save" && <SaveDialog onClose={() => setModal(null)} />}
      {modal === "sessions" && <SessionDialog onClose={() => setModal(null)} />}
      {modal === "new" && (
        <ConfirmDialog
          title="Start a new raffle?"
          message="This clears the current entry pool, draw rules, and winner history. Unsaved changes will be lost. Your saved sessions stay available."
          confirmLabel="New raffle"
          onConfirm={() => {
            dispatch({
              type: "NEW",
            });
            setTab("entries");
          }}
          onClose={() => setModal(null)}
        />
      )}
    </div>
  );
}
export default function App() {
  return (
    <AppContextProvider>
      <Raffler />
    </AppContextProvider>
  );
}
