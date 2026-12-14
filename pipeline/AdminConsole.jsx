// AdminConsole.jsx — "Admin side": the hireEZ Admin → Integrations marketplace.
// Integrations nav is selected. Apps connect with the Connect CTA; once
// connected they move into "My organization's integrations". Disconnect moves
// them back. Microsoft Teams is not a standalone connection — it is a scope of
// the Microsoft / Outlook Calendar connection ("Outlook Calendar + MS Teams"),
// chosen from the Outlook Calendar card's Connect dropdown.

/* ---------- brand logo tile ---------- */
function IntLogo({ logo, size = 44 }) {
  const r = Math.round(size * 0.22);
  if (logo.social) {
    return (
      <span style={{ width: size, height: size, borderRadius: r, background: "#fff", border: "1px solid #e6e6e8", display: "inline-flex", alignItems: "center", justifyContent: "center", flex: "none" }}>
        <Social name={logo.social} size={Math.round(size * 0.5)} />
      </span>
    );
  }
  if (logo.img) {
    return (
      <span style={{ width: size, height: size, borderRadius: r, background: logo.bg || "#fff", border: logo.border ? "1px solid #e6e6e8" : "none", display: "inline-flex", alignItems: "center", justifyContent: "center", flex: "none", overflow: "hidden" }}>
        <img src={logo.img} alt="" style={{ width: Math.round(size * 0.62), height: Math.round(size * 0.62), objectFit: "contain", display: "block" }} />
      </span>
    );
  }
  if (logo.icon) {
    return (
      <span style={{ width: size, height: size, borderRadius: r, background: logo.bg, border: logo.border ? "1px solid #e6e6e8" : "none", display: "inline-flex", alignItems: "center", justifyContent: "center", flex: "none" }}>
        <Icon name={logo.icon} size={Math.round(size * 0.5)} color={logo.fg} />
      </span>
    );
  }
  return (
    <span style={{ width: size, height: size, borderRadius: r, background: logo.bg, display: "inline-flex", alignItems: "center", justifyContent: "center", flex: "none", color: logo.fg || "#fff", fontWeight: 800, fontSize: Math.round(size * 0.4), letterSpacing: "-0.5px" }}>
      {logo.letter}
    </span>
  );
}

/* ---------- integration catalog ---------- */
const INTEGRATIONS = [
  // Video conferencing — the AI-interview capture surface
  { id: "zoom", name: "Zoom", cat: "conf", sub: "Video conferencing", logo: { bg: "#2D8CFF", icon: "video", fg: "#fff" } },
  { id: "meet", name: "Google Meet", cat: "conf", sub: "Video conferencing", soon: true, logo: { bg: "#e9f7ee", icon: "video", fg: "#00897B", border: true } },
  { id: "webex", name: "Webex", cat: "conf", sub: "Video conferencing", logo: { bg: "#0b8a3e", letter: "W" } },
  // ATS & CRMs
  { id: "ashby", name: "Ashby", cat: "ats", sub: "Applicant tracking", logo: { bg: "#5b50e6", letter: "A" } },
  { id: "greenhouse", name: "Greenhouse Harvest V3", cat: "ats", sub: "Applicant tracking", logo: { bg: "#24a36b", letter: "G" } },
  { id: "bullhorn", name: "Bullhorn", cat: "ats", sub: "Recruiting CRM", logo: { bg: "#fb5414", letter: "B" } },
  { id: "icims", name: "iCIMS", cat: "ats", sub: "Talent cloud", logo: { bg: "#e2231a", letter: "i" } },
  { id: "jazzhr", name: "JazzHR", cat: "ats", sub: "Applicant tracking", logo: { bg: "#2a7de1", letter: "J" } },
  { id: "lever", name: "Lever", cat: "ats", sub: "Recruiting CRM", logo: { bg: "#6f5bd6", letter: "L" } },
  { id: "smartrecruiters", name: "SmartRecruiters", cat: "ats", sub: "Talent acquisition", logo: { bg: "#00b4a0", letter: "S" } },
  { id: "workable", name: "Workable", cat: "ats", sub: "Applicant tracking", logo: { bg: "#1a8cff", letter: "W" } },
  // HRIS
  { id: "bamboo", name: "BambooHR", cat: "hris", sub: "HR information system", logo: { bg: "#7ac143", letter: "b" } },
  { id: "workday", name: "Workday", cat: "hris", sub: "HR information system", logo: { bg: "#f59f00", letter: "W" } },
  // Email
  { id: "gmail", name: "Gmail", cat: "email", sub: "sanjaysen@hireez.com", logo: { bg: "#fff", icon: "mail", fg: "#EA4335", border: true } },
  { id: "outlook", name: "Outlook", cat: "email", sub: "Email", logo: { bg: "#fff", icon: "mail", fg: "#0a64c2", border: true } },
  // Calendar
  { id: "gcal", name: "Google Calendar", cat: "cal", sub: "Calendar scheduling", logo: { bg: "#fff", icon: "calendar", fg: "#4285F4", border: true } },
  { id: "outlookcal", name: "Outlook Calendar", cat: "cal", sub: "Sync calendar & create Teams links requires MS365 Business/Enterprise", logo: { bg: "#fff", img: "../assets/outlook-calendar.png", border: true },
    connectOptions: [
      { key: "cal", title: "Outlook Calendar", toast: "Outlook Calendar" },
      { key: "teams", title: "Outlook Calendar + MS Teams", desc: "Required for auto-generating meeting links", note: "Calendar scheduling · Teams meeting links", toast: "Outlook Calendar + MS Teams" },
    ] },
  // Job distribution
  { id: "jobtarget", name: "JobTarget", cat: "job", sub: "Job distribution", logo: { bg: "#1f6fd0", letter: "J" } },
  { id: "zapier", name: "Zapier", cat: "job", sub: "Automation tool", logo: { bg: "#ff4f00", letter: "Z" } },
  { id: "linkedin", name: "LinkedIn Jobs", cat: "job", sub: "Job advertising", logo: { social: "linkedin" } },
];

const INT_BY_ID = Object.fromEntries(INTEGRATIONS.map((i) => [i.id, i]));

const CATS = [
  { id: "all", label: "All" },
  { id: "ats", label: "ATS/CRM" },
  { id: "hris", label: "HRIS" },
  { id: "email", label: "Email" },
  { id: "cal", label: "Calendar" },
  { id: "conf", label: "Conferencing" },
  { id: "job", label: "Job distribution and advertising" },
];

const GROUP_ORDER = [
  { cat: "conf", title: "Video conferencing" },
  { cat: "ats", title: "ATS & CRMs" },
  { cat: "hris", title: "HRIS" },
  { cat: "email", title: "Email" },
  { cat: "cal", title: "Calendar" },
  { cat: "job", title: "Job distribution & advertising" },
];

const AC_GRID = { display: "grid", gridTemplateColumns: "repeat(5, minmax(0, 1fr))", gap: 16 };

/* ---------- available-integration card ---------- */
function AvailableCard({ item, connecting, onConnect }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const hasOptions = !!item.connectOptions;
  return (
    <div style={{ background: "#fff", border: "1px solid #e6e6e8", borderRadius: 10, padding: "18px 18px 16px", display: "flex", flexDirection: "column", minHeight: 168, position: "relative" }}>
      <IntLogo logo={item.logo} />
      <div style={{ marginTop: 14, flex: 1 }}>
        <div style={{ fontSize: 14, fontWeight: 700, color: "#070707", lineHeight: 1.3 }}>{item.name}</div>
        <div style={{ fontSize: 12.5, color: "#737478", marginTop: 4 }}>{item.sub}</div>
        {item.note && (
          <div style={{ display: "inline-flex", alignItems: "center", gap: 5, marginTop: 8, fontSize: 11, fontWeight: 600, color: "#1a6b49", background: "#e3fcef", border: "1px solid #bfe9d4", borderRadius: 99, padding: "2px 8px", whiteSpace: "nowrap" }}>
            <EzMark size={12} /> {item.note}
          </div>
        )}
      </div>
      <div style={{ marginTop: 14, position: "relative" }}>
        {item.soon
          ? <Button variant="neutral" size="sm" disabled>Notify me</Button>
          : hasOptions
            ? <Button variant="secondary" size="sm" disabled={connecting} onClick={() => setMenuOpen((o) => !o)}>{connecting ? "Connecting…" : "Connect"}</Button>
            : <Button variant="secondary" size="sm" disabled={connecting} onClick={() => onConnect(item.id)}>{connecting ? "Connecting…" : "Connect"}</Button>}
        {hasOptions && menuOpen && !connecting && (
          <>
            <div onClick={() => setMenuOpen(false)} style={{ position: "fixed", inset: 0, zIndex: 40 }} />
            <div style={{ position: "absolute", bottom: "calc(100% + 8px)", left: 0, width: 284, background: "#fff", border: "1px solid #e6e6e8", borderRadius: 10, boxShadow: "0 12px 48px rgba(7,7,7,0.15)", padding: 6, zIndex: 41 }}>
              {item.connectOptions.map((opt) => (
                <button key={opt.key} onClick={() => { setMenuOpen(false); onConnect(item.id, opt); }}
                  style={{ display: "block", width: "100%", textAlign: "left", border: "1px solid transparent", background: "transparent", cursor: "pointer", fontFamily: "inherit", borderRadius: 8, padding: "10px 12px", transition: "background 120ms ease" }}
                  onMouseEnter={(e) => { e.currentTarget.style.background = "#f2f3f5"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; }}>
                  <div style={{ fontSize: 13.5, fontWeight: 700, color: "#070707" }}>{opt.title}</div>
                  {opt.desc && <div style={{ fontSize: 12, color: "#737478", marginTop: 2 }}>{opt.desc}</div>}
                </button>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

/* ---------- connected card (My organization's integrations) ---------- */
function ConnectedCard({ item, note, onDisconnect }) {
  return (
    <div style={{ background: "#fff", border: "1px solid #e6e6e8", borderRadius: 10, padding: "18px 18px 16px", display: "flex", flexDirection: "column", minHeight: 168 }}>
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between" }}>
        <IntLogo logo={item.logo} />
        <span title="Connected" style={{ width: 20, height: 20, borderRadius: 99, background: "#e3fcef", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
          <Icon name="check" size={13} color="#1a6b49" strokeWidth={2.8} />
        </span>
      </div>
      <div style={{ marginTop: 14, flex: 1 }}>
        <div style={{ fontSize: 14, fontWeight: 700, color: "#070707", lineHeight: 1.3 }}>{item.name}</div>
        <div style={{ fontSize: 12.5, color: "#3c4043", marginTop: 4 }}>{note || item.note || item.sub}</div>
      </div>
      <div style={{ marginTop: 14, display: "flex", alignItems: "center", gap: 8 }}>
        <Button variant="neutral" size="sm">Manage</Button>
        <Button variant="ghost" size="sm" onClick={() => onDisconnect(item.id)}>Disconnect</Button>
      </div>
    </div>
  );
}

/* ---------- integrations page ---------- */
function IntegrationsPage({ onToast, connected, setConnected, scopeNote, setScopeNote }) {
  const [connecting, setConnecting] = useState(() => new Set());
  const [filter, setFilter] = useState("all");
  const [query, setQuery] = useState("");
  const [orgOpen, setOrgOpen] = useState(true);
  const [expectOpen, setExpectOpen] = useState(false);

  const connect = (id, opt) => {
    setConnecting((s) => new Set(s).add(id));
    setScopeNote((m) => ({ ...m, [id]: opt && opt.note ? opt.note : undefined }));
    setTimeout(() => {
      setConnecting((s) => { const n = new Set(s); n.delete(id); return n; });
      setConnected((s) => new Set(s).add(id));
      onToast && onToast(`${opt && opt.toast ? opt.toast : INT_BY_ID[id].name} connected`);
    }, 950);
  };
  const disconnect = (id) => {
    setConnected((s) => { const n = new Set(s); n.delete(id); return n; });
    onToast && onToast(`${INT_BY_ID[id].name} disconnected`, "unplug");
  };

  const q = query.trim().toLowerCase();
  const orgItems = INTEGRATIONS.filter((i) => connected.has(i.id));
  const available = INTEGRATIONS.filter((i) => !connected.has(i.id)
    && (filter === "all" || i.cat === filter)
    && (!q || i.name.toLowerCase().includes(q)));
  const groups = GROUP_ORDER
    .map((g) => ({ ...g, items: available.filter((i) => i.cat === g.cat) }))
    .filter((g) => g.items.length);

  return (
    <div style={{ padding: "24px 40px 90px" }}>
      <h1 style={{ margin: 0, fontSize: 26, fontWeight: 800, color: "#070707", letterSpacing: "-0.4px" }}>Integrations</h1>
      <p style={{ margin: "8px 0 0", fontSize: 14, color: "#3c4043", maxWidth: 760, lineHeight: 1.5 }}>
        Welcome to the hireEZ integration page where you can connect to our ecosystem partners for your recruiting workflows in 1 click!
      </p>

      {/* what to expect */}
      <div style={{ marginTop: 14, marginBottom: 22 }}>
        <button onClick={() => setExpectOpen((o) => !o)} style={{ display: "flex", alignItems: "center", gap: 10, border: "none", background: "transparent", cursor: "pointer", fontFamily: "inherit", padding: 0 }}>
          <Icon name="chevron-down" size={18} color="#3c4043" style={{ transform: expectOpen ? "none" : "rotate(-90deg)", transition: "transform 140ms ease" }} />
          <span style={{ fontSize: 14.5, fontWeight: 600, color: "#070707" }}>What to expect when you integrate</span>
        </button>
        {expectOpen && (
          <p style={{ margin: "10px 0 0 28px", fontSize: 13, color: "#737478", maxWidth: 720, lineHeight: 1.6 }}>
            Connecting an app lets hireEZ read and write data on your behalf for that workflow only. Conferencing platforms use <strong style={{ color: "#3c4043" }}>bot-free, server-to-server</strong> capture — nothing joins the call. You can manage permissions or disconnect any integration at any time.
          </p>
        )}
      </div>

      {/* my organization's integrations */}
      <div style={{ background: "#fff", border: "1px solid #e6e6e8", borderRadius: 12, padding: "18px 22px 22px", marginBottom: 28 }}>
        <button onClick={() => setOrgOpen((o) => !o)} style={{ display: "flex", alignItems: "center", gap: 10, border: "none", background: "transparent", cursor: "pointer", fontFamily: "inherit", padding: 0, marginBottom: orgOpen ? 18 : 0 }}>
          <Icon name="chevron-down" size={18} color="#3c4043" style={{ transform: orgOpen ? "none" : "rotate(-90deg)", transition: "transform 140ms ease" }} />
          <span style={{ fontSize: 16, fontWeight: 700, color: "#070707" }}>My organization&rsquo;s integrations ({orgItems.length})</span>
        </button>
        {orgOpen && (
          orgItems.length
            ? <div style={AC_GRID}>{orgItems.map((i) => <ConnectedCard key={i.id} item={i} note={scopeNote[i.id]} onDisconnect={disconnect} />)}</div>
            : <div style={{ fontSize: 13, color: "#939499", padding: "8px 2px" }}>No integrations connected yet. Connect one from the list below.</div>
        )}
      </div>

      {/* available integrations */}
      <div style={{ fontSize: 18, fontWeight: 800, color: "#070707", marginBottom: 14, letterSpacing: "-0.2px" }}>Available integrations</div>

      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16, flexWrap: "wrap", marginBottom: 24 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
          {CATS.map((c) => {
            const on = filter === c.id;
            return (
              <button key={c.id} onClick={() => setFilter(c.id)} style={{
                border: on ? "1px solid #131b2a" : "1px solid #d7d7d9", background: on ? "#131b2a" : "#fff",
                color: on ? "#fff" : "#3c4043", cursor: "pointer", fontFamily: "inherit", fontSize: 13, fontWeight: 600,
                padding: "0 16px", height: 34, borderRadius: 99, whiteSpace: "nowrap",
              }}>{c.label}</button>
            );
          })}
        </div>
        <div style={{ position: "relative", width: 280, maxWidth: "100%" }}>
          <span style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", display: "inline-flex" }}><Icon name="search" size={16} color="#939499" /></span>
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search apps"
            style={{ width: "100%", height: 36, borderRadius: 8, border: "1px solid #d7d7d9", background: "#fff", padding: "0 12px 0 36px", fontFamily: "inherit", fontSize: 13.5, color: "#070707", outline: "none" }} />
        </div>
      </div>

      {groups.length
        ? groups.map((g) => (
            <div key={g.cat} style={{ marginBottom: 30 }}>
              <div style={{ fontSize: 15, fontWeight: 800, color: "#070707", marginBottom: 14 }}>{g.title}</div>
              <div style={AC_GRID}>
                {g.items.map((i) => <AvailableCard key={i.id} item={i} connecting={connecting.has(i.id)} onConnect={connect} />)}
              </div>
            </div>
          ))
        : <div style={{ fontSize: 13.5, color: "#939499", padding: "20px 2px" }}>No apps match your search.</div>}
    </div>
  );
}

/* ---------- EZ Admin top navigation ---------- */
const ADMIN_TABS = [
  { id: "users", label: "User Management" },
  { id: "settings", label: "Settings" },
  { id: "integrations", label: "Integrations" },
  { id: "crm", label: "CRM", caret: true },
  { id: "reports", label: "Reports" },
  { id: "activities", label: "Activities", caret: true },
];

function AdminTopNav({ active, onSelect }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 6, height: 56, padding: "0 20px", background: "#fff", borderBottom: "1px solid #e6e6e8", flex: "none" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 7, marginRight: 10 }}>
        <span style={{ fontSize: 22, fontWeight: 800, fontStyle: "italic", color: "#ffc021", letterSpacing: "-0.5px" }}>EZ</span>
        <span style={{ fontSize: 17, fontWeight: 800, color: "#070707", letterSpacing: "-0.2px" }}>Admin</span>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 2 }}>
        {ADMIN_TABS.map((t) => {
          const on = t.id === active;
          const clickable = t.id === "integrations" || t.id === "settings";
          return (
            <button key={t.id} onClick={clickable ? () => onSelect(t.id) : undefined} style={{
              border: "none", cursor: clickable ? "pointer" : "default", fontFamily: "inherit", display: "inline-flex", alignItems: "center", gap: 5,
              background: on ? "#e2f0ff" : "transparent", color: on ? "#0071c5" : "#3c4043", fontWeight: on ? 700 : 600, fontSize: 14,
              padding: "7px 12px", borderRadius: 8,
            }}>
              {t.label}{t.caret ? <Icon name="chevron-down" size={15} /> : null}
            </button>
          );
        })}
      </div>

      <div style={{ flex: 1 }} />

      <button style={{ display: "inline-flex", alignItems: "center", gap: 8, border: "1px solid #d7d7d9", background: "#fff", cursor: "pointer", fontFamily: "inherit", fontSize: 13.5, fontWeight: 600, color: "#070707", padding: "0 12px", height: 36, borderRadius: 99 }}>
        Sales Demo - AIC <Icon name="chevron-down" size={15} color="#737478" />
      </button>
      <IconBtn icon="circle-help" title="Help" />
      <div style={{ position: "relative", margin: "0 2px" }}>
        <IconBtn icon="gift" title="What's new" color="#e85741" />
        <span style={{ position: "absolute", top: -2, right: -4, background: "#e85741", color: "#fff", fontSize: 9.5, fontWeight: 800, borderRadius: 99, padding: "1px 4px", lineHeight: "12px", border: "1.5px solid #fff" }}>99+</span>
      </div>
      <button style={{
        display: "inline-flex", alignItems: "center", gap: 8, cursor: "pointer", fontFamily: "inherit", fontSize: 13.5, fontWeight: 700,
        padding: "0 14px", height: 36, borderRadius: 99, background: "#fff", color: "#070707", border: "1.5px solid transparent",
        backgroundImage: "linear-gradient(#fff,#fff), linear-gradient(90deg,#2764FC,#43C1EB)", backgroundOrigin: "border-box", backgroundClip: "padding-box, border-box",
      }}>
        <EzMark size={17} /> EZ Agent
      </button>
      <Avatar src="../assets/avatars/05.jpg" size={34} style={{ marginLeft: 4 }} />
    </div>
  );
}

function AdminConsole() {
  const [adminTab, setAdminTab] = useState("integrations");
  const [connected, setConnected] = useState(() => new Set(["gmail", "gcal", "zoom"]));
  const [scopeNote, setScopeNote] = useState({});
  const [toast, setToast] = useState(null);
  useEffect(() => { if (window.lucide) window.lucide.createIcons(); });
  useEffect(() => { if (!toast) return; const t = setTimeout(() => setToast(null), 2400); return () => clearTimeout(t); }, [toast]);
  const showToast = (m, icon = "check") => setToast({ msg: m, icon });

  return (
    <div style={{ flex: 1, minHeight: 0, display: "flex", flexDirection: "column" }}>
      <AdminTopNav active={adminTab} onSelect={setAdminTab} />
      <div className="app-scroll nv-scroll" style={{ background: "#f7f8fa" }}>
        {adminTab === "settings" ? <SettingsPage connected={connected} scopeNote={scopeNote} onGoIntegrations={() => setAdminTab("integrations")} /> : <IntegrationsPage onToast={showToast} connected={connected} setConnected={setConnected} scopeNote={scopeNote} setScopeNote={setScopeNote} />}
      </div>
      <Toast toast={toast} />
    </div>
  );
}

Object.assign(window, { AdminConsole });
