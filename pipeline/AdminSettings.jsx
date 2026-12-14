// AdminSettings.jsx — Admin → Settings page. Left settings nav (matches the
// hireEZ Settings layout) + content panels. Adds an "EZ Notetaker" section
// above "Conversational AI" with the AI-notes customization controls.

/* shared across a card: are this card's controls editable (overridden)? */
const SgOverrideCtx = React.createContext(true);

/* ---------- inherited / override card ---------- */
function SgInheritChip() {
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "#eef0f3", color: "#5b6168", fontSize: 12, fontWeight: 600, borderRadius: 99, padding: "3px 10px", whiteSpace: "nowrap" }}>
      Using organization settings
    </span>
  );
}

function SgCard({ title, desc, defaultOver = false, lockOverride = false, disabled = false, children }) {
  const [over, setOver] = useState(defaultOver);
  const effectiveOver = disabled ? false : over;
  return (
    <div style={{ background: "#fff", border: "1px solid #e6e6e8", borderRadius: 12, padding: "20px 24px 6px", marginBottom: 20, opacity: disabled ? 0.55 : 1 }}>
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 16, marginBottom: 6 }}>
        <div style={{ minWidth: 0 }}>
          <span style={{ fontSize: 16, fontWeight: 700, color: "#070707" }}>{title}</span>
          {desc && <div style={{ fontSize: 13, color: "#737478", marginTop: 6, lineHeight: 1.5, maxWidth: 640 }}>{desc}</div>}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 12, flex: "none" }}>
          {!disabled && !over && <SgInheritChip />}
          {!disabled && !lockOverride && (
            over
              ? <Button variant="tertiary" size="sm" onClick={() => setOver(false)}>Undo override</Button>
              : <Button variant="neutral" size="sm" onClick={() => setOver(true)}>Override</Button>
          )}
        </div>
      </div>
      <SgOverrideCtx.Provider value={effectiveOver}>
        <div style={{ paddingTop: 8, pointerEvents: disabled ? "none" : "auto" }}>{children}</div>
      </SgOverrideCtx.Provider>
    </div>
  );
}

function SgRow({ label, desc, control, last }) {
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 20, padding: "15px 0", borderBottom: last ? "none" : "1px solid #f0f0f2" }}>
      <div style={{ minWidth: 0 }}>
        <div style={{ fontSize: 13.5, fontWeight: 600, color: "#070707" }}>{label}</div>
        {desc && <div style={{ fontSize: 12.5, color: "#737478", marginTop: 3, lineHeight: 1.5, maxWidth: 560 }}>{desc}</div>}
      </div>
      <div style={{ flex: "none" }}>{control}</div>
    </div>
  );
}

function SgToggleRow({ label, desc, def = false, last }) {
  const editable = React.useContext(SgOverrideCtx);
  const [on, setOn] = useState(def);
  return <SgRow label={label} desc={desc} last={last} control={<Toggle on={on} onChange={setOn} disabled={!editable} />} />;
}

function SgSelect({ children }) {
  const editable = React.useContext(SgOverrideCtx);
  return <Button variant="neutral" size="sm" iconRight="chevron-down" disabled={!editable}>{children}</Button>;
}

/* removable stage tokens (matches the hireEZ stage multi-select) */
function SgStageField({ initial }) {
  const editable = React.useContext(SgOverrideCtx);
  const [stages, setStages] = useState(initial);
  const remove = (s) => editable && setStages((xs) => xs.filter((x) => x !== s));
  return (
    <div style={{
      display: "flex", flexWrap: "wrap", alignItems: "center", gap: 8, padding: "10px 36px 10px 10px", position: "relative",
      border: "1px solid #d7d7d9", borderRadius: 8, background: "#fff", minHeight: 44,
      opacity: editable ? 1 : 0.55, pointerEvents: editable ? "auto" : "none",
    }}>
      {stages.map((s) => (
        <span key={s} style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "#e8f2fd", color: "#0071c5", fontSize: 13, fontWeight: 500, borderRadius: 4, padding: "4px 8px" }}>
          {s}
          <span onClick={() => remove(s)} style={{ display: "inline-flex", cursor: "pointer" }}><Icon name="x" size={12} color="#0071c5" /></span>
        </span>
      ))}
      <span style={{ position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)", display: "inline-flex" }}><Icon name="chevron-down" size={16} color="#8a9099" /></span>
    </div>
  );
}

/* single-select dropdown (matches the destination-stage control) */
function SgDropdown({ value, width = 240 }) {
  const editable = React.useContext(SgOverrideCtx);
  return (
    <div style={{
      display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, width, maxWidth: "100%",
      height: 40, padding: "0 12px", border: "1px solid #d7d7d9", borderRadius: 8, background: "#fff",
      fontSize: 13.5, color: "#070707", cursor: editable ? "pointer" : "default",
      opacity: editable ? 1 : 0.55, pointerEvents: editable ? "auto" : "none",
    }}>
      {value}<Icon name="chevron-down" size={16} color="#737478" />
    </div>
  );
}

function SgFieldLabel({ title, desc }) {
  return (
    <>
      <div style={{ fontSize: 13.5, fontWeight: 700, color: "#070707", marginBottom: 4 }}>{title}</div>
      <div style={{ fontSize: 12.5, color: "#737478", lineHeight: 1.5, marginBottom: 12 }}>{desc}</div>
    </>
  );
}

function SgStepper({ value, unit }) {
  const editable = React.useContext(SgOverrideCtx);
  return (
    <div style={{ display: "inline-flex", alignItems: "center", border: "1px solid #d7d7d9", borderRadius: 8, overflow: "hidden", height: 34, opacity: editable ? 1 : 0.45, pointerEvents: editable ? "auto" : "none" }}>
      <span style={{ width: 32, display: "inline-flex", alignItems: "center", justifyContent: "center", color: "#737478", borderRight: "1px solid #e6e6e8", cursor: "pointer" }}><Icon name="minus" size={15} /></span>
      <span style={{ minWidth: 64, textAlign: "center", fontSize: 13.5, fontWeight: 600, color: "#070707" }}>{value} <span style={{ color: "#939499", fontWeight: 500 }}>{unit}</span></span>
      <span style={{ width: 32, display: "inline-flex", alignItems: "center", justifyContent: "center", color: "#737478", borderLeft: "1px solid #e6e6e8", cursor: "pointer" }}><Icon name="plus" size={15} /></span>
    </div>
  );
}

/* ---------- EZ Notetaker panel ---------- */
function SgConferenceStatus({ connected, scopeNote, onGoIntegrations }) {
  const conf = INTEGRATIONS.filter((i) => i.cat === "conf");
  const isOn = (id) => connected && connected.has(id);
  const teamsOn = isOn("outlookcal") && scopeNote && scopeNote["outlookcal"] && /teams/i.test(scopeNote["outlookcal"]);
  const live = conf.filter((c) => isOn(c.id));
  if (teamsOn) live.push({ id: "msteams", name: "Microsoft Teams", sub: "Teams meeting links · via Outlook Calendar", logo: { bg: "#6264A7", icon: "video", fg: "#fff" } });
  const ready = live.length > 0;
  return (
    <div style={{ background: "#fff", border: "1px solid #e6e6e8", borderRadius: 12, padding: "20px 24px", marginBottom: 20 }}>
      {/* header */}
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 16, marginBottom: 16 }}>
        <div style={{ display: "flex", alignItems: "flex-start", gap: 12, minWidth: 0 }}>
          <span style={{ width: 36, height: 36, borderRadius: 9, background: "#eaf2ff", display: "inline-flex", alignItems: "center", justifyContent: "center", flex: "none" }}>
            <Icon name="video" size={18} color="#0071c5" />
          </span>
          <div style={{ minWidth: 0 }}>
            <div style={{ fontSize: 15, fontWeight: 700, color: "#070707" }}>Connected video conferencing</div>
            <div style={{ fontSize: 12.5, color: "#737478", marginTop: 2 }}>Platforms the EZ Notetaker joins to capture interviews from.</div>
          </div>
        </div>
        {ready && <Button variant="tertiary" size="sm" iconRight="arrow-up-right" onClick={onGoIntegrations}>Manage in Integrations</Button>}
      </div>

      {ready ? (
        <>
          {/* connected platforms — side by side */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 10 }}>
            {live.map((c) => (
              <div key={c.id} style={{
                display: "flex", alignItems: "center", gap: 11, padding: "11px 13px",
                border: "1px solid #e6e6e8", borderRadius: 10, minWidth: 0,
              }}>
                <IntLogo logo={c.logo} size={32} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 13.5, fontWeight: 700, color: "#070707", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{c.name}</div>
                  <div style={{ fontSize: 12, color: "#737478", marginTop: 1, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{c.sub}</div>
                </div>
                <span title="Connected" style={{ display: "inline-flex", alignItems: "center", gap: 5, fontSize: 11.5, fontWeight: 700, color: "#1a6b49", flex: "none" }}>
                  <span style={{ width: 7, height: 7, borderRadius: 99, background: "#36b37e" }} /> Connected
                </span>
              </div>
            ))}
          </div>
        </>
      ) : (
        <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "16px 16px", border: "1px solid #CB8601", borderRadius: 10, background: "#FFF4DC" }}>
          <span style={{ width: 36, height: 36, borderRadius: 9, background: "#fff", border: "1px solid #f3e3b8", display: "inline-flex", alignItems: "center", justifyContent: "center", flex: "none" }}><Icon name="video-off" size={18} color="#cb8601" /></span>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 13.5, fontWeight: 700, color: "#070707" }}>No video conferencing connected</div>
            <div style={{ fontSize: 12.5, color: "#737478", marginTop: 2 }}>The EZ Notetaker can't capture interviews until a platform is connected.</div>
          </div>
          <Button variant="primary" size="sm" iconRight="arrow-up-right" onClick={onGoIntegrations}>Connect a platform</Button>
        </div>
      )}
    </div>
  );
}

function AINotetakerPanel({ connected, scopeNote, onGoIntegrations }) {
  const teamsConf = connected && connected.has("outlookcal") && scopeNote && scopeNote["outlookcal"] && /teams/i.test(scopeNote["outlookcal"]);
  const hasConf = teamsConf || INTEGRATIONS.some((i) => i.cat === "conf" && connected && connected.has(i.id));
  return (
    <>
      <div style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
        <h1 style={{ margin: 0, fontSize: 26, fontWeight: 800, color: "#070707", letterSpacing: "-0.4px" }}>EZ Notetaker</h1>
        <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: 0.4, textTransform: "uppercase", color: "#92670a", background: "#FFF4DC", border: "1px solid #e7cd92", borderRadius: 6, padding: "3px 9px" }}>Not in v1</span>
      </div>
      <p style={{ margin: "8px 0 22px", fontSize: 14, color: "#3c4043", maxWidth: 760, lineHeight: 1.5 }}>
        Control how EZ Agent captures, transcribes, and scores live interviews for this workspace.
      </p>

      <div style={{ opacity: 0.5, pointerEvents: "none", userSelect: "none" }} aria-disabled="true">
        <SgConferenceStatus connected={connected} scopeNote={scopeNote} onGoIntegrations={onGoIntegrations} />

        <SgCard title="Capture &amp; recording" desc="When EZ Agent joins to capture and how candidates are notified." defaultOver disabled>
          <SgToggleRow label="EZ Notetaker on by default" def={true} desc={<>Interviews are scheduled with EZ Notetaker enabled, so EZ Agent joins to capture and score them automatically.<br />Turning capture off makes an interview fully private — no transcript, no scoring.</>} last />
        </SgCard>

        <SgCard title="Where it applies" desc="Which pipeline stages the EZ Notetaker captures interviews from." disabled>
          <div style={{ padding: "6px 0 10px", maxWidth: 620 }}>
            <SgFieldLabel title="Capture-eligible stages" desc="The EZ Notetaker captures interviews scheduled from these stages. Stages outside this list are not recorded." />
            <SgStageField initial={["Preliminary call", "1st round", "2nd round", "Onsite / panel", "Final round"]} />
          </div>
        </SgCard>

        <SgCard title="Summary &amp; insights" desc="Post-interview recap and insights generated for the team." disabled>
          <SgToggleRow label="Send interview summary email to interviewer" def={true} desc="The hiring manager receives the recommendation, competency assessment, and watch-outs after each interview." last />
        </SgCard>
      </div>
    </>
  );
}

/* ---------- light stubs for other settings pages ---------- */
function SgStub({ title }) {
  return (
    <>
      <h1 style={{ margin: 0, fontSize: 26, fontWeight: 800, color: "#070707", letterSpacing: "-0.4px" }}>{title}</h1>
      <p style={{ margin: "8px 0 22px", fontSize: 14, color: "#3c4043", maxWidth: 760, lineHeight: 1.5 }}>Defaults for this workspace. Inherits from the organization unless overridden here.</p>
      <div style={{ background: "#fff", border: "1px solid #e6e6e8", borderRadius: 12, padding: "40px 24px", textAlign: "center" }}>
        <div style={{ display: "inline-flex", marginBottom: 10 }}><Icon name="sliders-horizontal" size={26} color="#b1b2b5" /></div>
        <div style={{ fontSize: 13.5, color: "#939499" }}>{title} settings are inherited from your organization.</div>
      </div>
    </>
  );
}

/* ---------- settings left nav + page ---------- */
const SG_NAV = [
  {
    group: "Recruiting settings", items: [
      "Sourcing settings", "Hiring processes", "Project settings", "Automations", "Forms", "Custom fields",
      "Email settings", "Job board settings", "Notes & Tags", "CRM", "Offer management",
      "hireEZ source tracking", "ATS source tracking", "Organization", "Company profile",
      { id: "ai-notetaker", label: "EZ Notetaker", v1out: true },
      { id: "conversational-ai", label: "Conversational AI" },
    ],
  },
  { group: "Download settings", items: ["CSV download templates"] },
  { group: "Security settings", items: ["Single sign-on (SSO)"] },
];

function normItem(it) { return typeof it === "string" ? { id: it, label: it } : it; }

function SettingsPage({ connected, scopeNote, onGoIntegrations }) {
  const [sel, setSel] = useState("ai-notetaker");
  return (
    <div style={{ display: "flex", alignItems: "flex-start", minHeight: 0 }}>
      {/* settings nav */}
      <div style={{ width: 248, flex: "none", padding: "20px 10px 40px 18px", background: "#fff", boxShadow: "4px 0 16px rgba(7,7,7,0.06)", position: "relative", zIndex: 1, minHeight: "calc(100vh - 106px)" }}>
        {SG_NAV.map((g) => (
          <div key={g.group} style={{ marginBottom: 18 }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 10px", marginBottom: 6 }}>
              <span style={{ fontSize: 11, fontWeight: 700, color: "#939499", letterSpacing: 0.6, textTransform: "uppercase" }}>{g.group}</span>
              <Icon name="chevron-down" size={15} color="#b1b2b5" />
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 1 }}>
              {g.items.map((raw) => {
                const it = normItem(raw);
                const on = sel === it.id;
                const isAI = it.id === "ai-notetaker";
                return (
                  <button key={it.id} onClick={() => setSel(it.id)} style={{
                    position: "relative", display: "flex", alignItems: "center", gap: 8, width: "100%", textAlign: "left",
                    border: "none", cursor: "pointer", fontFamily: "inherit", borderRadius: 0, padding: "0 10px", height: 34, overflow: "hidden",
                    background: on ? "#e2f0ff" : "transparent", color: on ? "#070707" : "#3c4043", fontWeight: on ? 600 : 500, fontSize: 13.5,
                  }}>
                    {it.label}
                    {it.v1out && <span style={{ marginLeft: "auto", flex: "none", fontSize: 9.5, fontWeight: 700, letterSpacing: 0.3, textTransform: "uppercase", color: "#92670a", background: "#FFF4DC", border: "1px solid #e7cd92", borderRadius: 5, padding: "1px 5px" }}>Not in v1</span>}
                    {on && <span style={{ position: "absolute", right: 0, top: 0, bottom: 0, width: 3, background: "#0071c5" }} />}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* content */}
      <div style={{ flex: 1, minWidth: 0, padding: "26px 40px 90px", maxWidth: 960 }}>
        {sel === "ai-notetaker" ? <AINotetakerPanel connected={connected} scopeNote={scopeNote} onGoIntegrations={onGoIntegrations} />
          : sel === "conversational-ai" ? <SgStub title="Conversational AI" />
          : <SgStub title={normItem(SG_NAV.flatMap((g) => g.items).find((i) => normItem(i).id === sel)).label} />}
      </div>
    </div>
  );
}

Object.assign(window, { SettingsPage });
