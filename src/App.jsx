// App.jsx
import { useState } from "react";
import { T } from "./Tokens";
import { USER_ID } from "./config";
import { GlobalStyles } from "./components/UI";
import History from "./pages/History";
import Chat from "./pages/Chat";
import AboutUs from "./pages/AboutUs";

// ── Navbar ───────────────────────────────────────────────────────
function Navbar({ view, setView, activeSession, onNewSession }) {
  return (
    <nav
      style={{
        background: T.bg1,
        borderBottom: `1px solid ${T.border}`,
        display: "flex",
        alignItems: "stretch",
        flexShrink: 0,
        height: 44,
      }}
    >
      {/* Logo */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 8,
          padding: "0 16px",
          borderRight: `1px solid ${T.border}`,
          flexShrink: 0,
        }}
      >
        <div
          style={{
            width: 22,
            height: 22,
            borderRadius: 5,
            background: T.greenDim,
            border: `1px solid ${T.greenBorder}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <svg width="11" height="11" viewBox="0 0 24 24" fill={T.green}>
            <path d="M9 21c0 .55.45 1 1 1h4c.55 0 1-.45 1-1v-1H9v1zm3-19C8.14 2 5 5.14 5 9c0 2.38 1.19 4.47 3 5.74V17c0 .55.45 1 1 1h6c.55 0 1-.45 1-1v-2.26c1.81-1.27 3-3.36 3-5.74 0-3.86-3.14-7-7-7z" />
          </svg>
        </div>
        <span
          className="hide-mobile"
          style={{ fontSize: 11, color: T.textSecondary, fontWeight: 500 }}
        >
          FactoScope
        </span>
      </div>

      {/* Tabs */}
      <button
        className={`nav-btn ${view === "history" ? "active" : ""}`}
        onClick={() => setView("history")}
      >
        <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
          <path d="M13 3c-4.97 0-9 4.03-9 9H1l3.89 3.89.07.14L9 12H6c0-3.87 3.13-7 7-7s7 3.13 7 7-3.13 7-7 7c-1.93 0-3.68-.79-4.94-2.06l-1.42 1.42C8.27 19.99 10.51 21 13 21c4.97 0 9-4.03 9-9s-4.03-9-9-9zm-1 5v5l4.28 2.54.72-1.21-3.5-2.08V8H12z" />
        </svg>
        History
      </button>

      <button
        className={`nav-btn ${view === "chat" ? "active" : ""}`}
        onClick={() => setView("chat")}
      >
        <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
          <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z" />
        </svg>
        Chat
        <span className="hide-mobile" style={{ color: T.textDim }}>
          · {activeSession}
        </span>
      </button>

      <button
        className={`nav-btn ${view === "about" ? "active" : ""}`}
        onClick={() => setView("about")}
      >
        <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
          <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z" />
        </svg>
        About Us
      </button>

      {/* Right side */}
      <div
        style={{
          marginLeft: "auto",
          display: "flex",
          alignItems: "center",
          gap: 8,
          paddingRight: 14,
        }}
      >
        <span
          className="hide-mobile"
          style={{
            fontSize: 9,
            color: T.textDim,
            background: T.bg3,
            border: `1px solid ${T.border}`,
            borderRadius: T.radiusSm,
            padding: "2px 8px",
          }}
        >
          {USER_ID}
        </span>

        <button
          onClick={onNewSession}
          style={{
            padding: "5px 11px",
            background: T.greenDim,
            border: `1px solid ${T.greenBorder}`,
            borderRadius: T.radius,
            color: T.greenText,
            fontSize: 10,
            cursor: "pointer",
            fontFamily: T.fontMono,
            display: "flex",
            alignItems: "center",
            gap: 5,
            transition: "all 0.15s",
          }}
        >
          <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor">
            <path d="M19 13H13v6h-2v-6H5v-2h6V5h2v6h6v2z" />
          </svg>
          <span className="hide-mobile">New session</span>
        </button>
      </div>
    </nav>
  );
}

// ── App ──────────────────────────────────────────────────────────
export default function App() {
  const [view, setView] = useState("history");
  const [activeSession, setActiveSession] = useState("1");

  const openSession = (sessionId) => {
    setActiveSession(sessionId);
    setView("chat");
  };

  const newSession = () => {
    setActiveSession(String(Date.now()).slice(-6));
    setView("chat");
  };

  return (
    <>
      <GlobalStyles />
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          height: "100vh",
          background: T.bg0,
          fontFamily: T.fontMono,
        }}
      >
        <Navbar
          view={view}
          setView={setView}
          activeSession={activeSession}
          onNewSession={newSession}
        />

        <div style={{ flex: 1, overflow: "hidden" }}>
          {view === "history" ? (
            <History onOpenSession={openSession} />
          ) : view === "chat" ? (
            <Chat sessionId={activeSession} />
          ) : view === "about" ? (
            <AboutUs />
          ) : null}
        </div>
      </div>
    </>
  );
}
