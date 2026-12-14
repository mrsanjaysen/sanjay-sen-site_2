// BrowserShell.jsx — interactive Chrome-style browser shell with real switchable tabs

function Favicon({ kind, size = 15 }) {
  if (kind === "gmail") {
    return (
      <svg width={size} height={size} viewBox="0 0 52 40" style={{ flex: "none" }}>
        <path fill="#4285F4" d="M3.6 40h7.3V22.2L0 14v22.4C0 38.4 1.6 40 3.6 40z" />
        <path fill="#34A853" d="M41.1 40h7.3c2 0 3.6-1.6 3.6-3.6V14L41.1 22.2z" />
        <path fill="#FBBC04" d="M41.1 7.3v14.9L52 14V9.1c0-4.5-5.2-7.1-8.8-4.4z" />
        <path fill="#EA4335" d="M10.9 22.2V7.3L26 18.6 41.1 7.3v14.9L26 33.5z" />
        <path fill="#C5221F" d="M0 9.1V14l10.9 8.2V7.3L8.8 4.7C5.2 2 0 4.6 0 9.1z" />
      </svg>
    );
  }
  if (kind === "hireez") return <EzMark size={size} />;
  return <span style={{ width: size, height: size, borderRadius: 4, background: "#5f6368", display: "inline-block", flex: "none" }} />;
}

const SHELL = { bar: "#202124", tab: "#35363a", text: "#e8eaed", dim: "#9aa0a6", url: "#282a2d" };

function ShellTab({ tab, active, closable, onActivate, onClose }) {
  const curve = (flip) => (
    <svg width="9" height="12" viewBox="0 0 9 12" style={{ position: "absolute", bottom: 0, [flip ? "right" : "left"]: -9, transform: flip ? "scaleX(-1)" : "none" }}>
      <path d="M0 12C2.4 11 7 9 9 0V12H0Z" fill={SHELL.tab} />
    </svg>
  );
  return (
    <div onClick={onActivate} style={{
      position: "relative", height: 36, alignSelf: "flex-end", padding: "0 10px 0 13px",
      display: "flex", alignItems: "center", gap: 9, cursor: "pointer",
      background: active ? SHELL.tab : "transparent", borderRadius: "10px 10px 0 0",
      minWidth: 150, maxWidth: 260, fontFamily: "system-ui, sans-serif", fontSize: 12.5,
      color: active ? SHELL.text : SHELL.dim,
    }}>
      {active && curve(false)}
      {active && curve(true)}
      <Favicon kind={tab.fav} />
      <span style={{ flex: 1, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{tab.title}</span>
      {closable && (
        <span onClick={(e) => { e.stopPropagation(); onClose(); }} title="Close tab" style={{
          width: 18, height: 18, borderRadius: 99, display: "inline-flex", alignItems: "center", justifyContent: "center", flex: "none",
        }} onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(255,255,255,.12)")} onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}>
          <svg width="9" height="9" viewBox="0 0 10 10"><path d="M1 1l8 8M9 1L1 9" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" /></svg>
        </span>
      )}
    </div>
  );
}

function ToolIcon({ d, dim, onClick, title }) {
  return (
    <button onClick={onClick} title={title} style={{ width: 30, height: 30, border: "none", background: "transparent", cursor: "pointer", borderRadius: 99, display: "inline-flex", alignItems: "center", justifyContent: "center", color: dim ? "#5f6368" : "#cdd1d6" }}
      onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(255,255,255,.08)")} onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}>
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">{d}</svg>
    </button>
  );
}

function BrowserShell({ tabs, activeId, onActivate, onClose, onNewTab, children }) {
  const active = tabs.find((t) => t.id === activeId) || tabs[0];
  return (
    <div style={{ flex: 1, minHeight: 0, display: "flex", flexDirection: "column", background: SHELL.tab }}>
      {/* tab strip */}
      <div style={{ display: "flex", alignItems: "center", height: 44, background: SHELL.bar, paddingRight: 8, flex: "none" }}>
        <div style={{ display: "flex", gap: 8, padding: "0 16px" }}>
          <div style={{ width: 12, height: 12, borderRadius: "50%", background: "#ff5f57" }} />
          <div style={{ width: 12, height: 12, borderRadius: "50%", background: "#febc2e" }} />
          <div style={{ width: 12, height: 12, borderRadius: "50%", background: "#28c840" }} />
        </div>
        <div style={{ display: "flex", alignItems: "flex-end", height: "100%", paddingLeft: 4, gap: 2, flex: 1 }}>
          {tabs.map((t) => (
            <ShellTab key={t.id} tab={t} active={t.id === active.id} closable={tabs.length > 1}
              onActivate={() => onActivate(t.id)} onClose={() => onClose(t.id)} />
          ))}
          <button onClick={onNewTab} title="New tab" style={{ width: 28, height: 28, marginLeft: 6, alignSelf: "center", border: "none", background: "transparent", color: SHELL.dim, cursor: "pointer", borderRadius: 99, display: "inline-flex", alignItems: "center", justifyContent: "center" }}
            onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(255,255,255,.08)")} onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M12 5v14M5 12h14" /></svg>
          </button>
        </div>
      </div>

      {/* toolbar */}
      <div style={{ height: 44, background: SHELL.tab, display: "flex", alignItems: "center", gap: 2, padding: "0 10px", flex: "none" }}>
        <ToolIcon title="Back" d={<path d="M19 12H5M12 19l-7-7 7-7" />} />
        <ToolIcon title="Forward" d={<path d="M5 12h14M12 5l7 7-7 7" />} />
        <ToolIcon title="Reload" d={<><path d="M23 4v6h-6" /><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10" /></>} />
        <div style={{
          flex: 1, height: 32, borderRadius: 16, background: SHELL.url, display: "flex", alignItems: "center", gap: 9, padding: "0 14px", margin: "0 8px",
        }}>
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#9aa0a6" strokeWidth="2"><rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V7a4 4 0 0 1 8 0v4" /></svg>
          <span style={{ flex: 1, color: SHELL.text, fontSize: 13, fontFamily: "system-ui, sans-serif", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{active.url}</span>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#9aa0a6" strokeWidth="2"><circle cx="12" cy="12" r="10" /><path d="M12 16v-4M12 8h.01" /></svg>
        </div>
        <ToolIcon title="Extensions" d={<><path d="M12 2l2 5 5 .5-3.5 3.5 1 5-4.5-2.5L7 19l1-5L4.5 10.5 9.5 10z" /></>} />
        <Avatar src="../assets/avatars/05.jpg" size={26} />
      </div>

      {/* viewport */}
      <div style={{ flex: 1, minHeight: 0, background: "#fff", overflow: "hidden", display: "flex", flexDirection: "column" }}>
        {children}
      </div>
    </div>
  );
}

Object.assign(window, { BrowserShell, Favicon });
