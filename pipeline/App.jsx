// App.jsx — 4-step demo controller (StepNav + per-step scenes)

function Toast({ toast }) {
  if (!toast) return null;
  return (
    <div style={{
      position: "fixed", top: 72, left: "50%", transform: "translateX(-50%)", zIndex: 95,
      background: "#131b2a", color: "#fff", padding: "10px 18px", borderRadius: 10,
      fontSize: 13.5, fontWeight: 600, boxShadow: "0 12px 40px rgba(7,7,7,.3)", animation: "nvFadeUp 220ms ease-out",
      display: "inline-flex", alignItems: "center", gap: 9,
    }}>
      <Icon name={toast.icon || "check"} size={16} color="#43C1EB" /> {toast.msg}
    </div>
  );
}

const HERO = CANDIDATES.find((c) => c.isHero);

/* ---- Step 1: recruiter advances & schedules ---- */
function Step1Pipeline({ onOpenProfile, onToast }) {
  const [candidates, setCandidates] = useState(() => CANDIDATES.map((c) => ({ ...c })));
  const [counts, setCounts] = useState({ first: 36, further: 22, offer: 0, hired: 0 });
  const [activeStage, setActiveStage] = useState("first");
  const [selected, setSelected] = useState(new Set());
  const [advanceCand, setAdvanceCand] = useState(null);

  const hero = candidates.find((c) => c.isHero);
  const scheduled = hero.stage === "further";

  const toggle = (id) => setSelected((s) => { const n = new Set(s); n.has(id) ? n.delete(id) : n.add(id); return n; });
  const toggleAll = () => {
    const sel = candidates.filter((c) => c.stage === activeStage && !c.restricted);
    setSelected((s) => sel.every((c) => s.has(c.id)) ? new Set() : new Set(sel.map((c) => c.id)));
  };
  const doSchedule = (cand, useAI = true) => {
    setCandidates((cs) => cs.map((c) => c.id === cand.id ? { ...c, stage: "further", subStage: null, interview: { state: useAI ? "collecting" : "none" } } : c));
    setCounts((p) => ({ ...p, [cand.stage]: Math.max(0, p[cand.stage] - 1), further: p.further + 1 }));
    setAdvanceCand(null); setSelected(new Set()); setActiveStage("further");
    onToast({ msg: useAI ? "EZ Agent is now coordinating the interview" : "Candidate advanced", icon: "sparkles" });
  };
  const reset = () => {
    setCandidates(CANDIDATES.map((c) => ({ ...c }))); setCounts({ first: 36, further: 22, offer: 0, hired: 0 });
    setActiveStage("first"); setSelected(new Set()); setAdvanceCand(null);
  };

  return (
    <>
      <PipelineView
        candidates={candidates} counts={counts} activeStage={activeStage} setActiveStage={(k) => { setActiveStage(k); setSelected(new Set()); }}
        selected={selected} onToggle={toggle} onToggleAll={toggleAll}
        onAdvance={setAdvanceCand} onReject={(c) => onToast({ msg: `${c.name || "Candidate"} moved to rejected`, icon: "x" })}
        onOpenProfile={(c) => onOpenProfile(c, {})}
      />
      {advanceCand && <AdvanceDrawer cand={advanceCand} onClose={() => setAdvanceCand(null)} onSchedule={doSchedule} />}
      {!advanceCand && (
        <div className="demo-bar">
          <span style={{ maxWidth: 520, lineHeight: 1.4 }}>
            {scheduled
              ? <>Done — Alexis moved to <b>Further rounds</b>, status <b>EZ Agent is collecting availability</b>. Continue to <b>Step 2</b>.</>
              : <>Click <b>Advance</b> on <b>Alexis Steed</b>, pick <b>Further rounds</b>, then <b>Schedule with AI</b>.</>}
          </span>
          {scheduled
            ? <button className="demo-cta ghost" onClick={reset} style={{ padding: "8px 12px" }}><Icon name="rotate-ccw" size={15} /> Replay</button>
            : <button className="demo-cta" onClick={() => setAdvanceCand(hero)}>Advance Alexis <Icon name="arrow-right" size={15} /></button>}
        </div>
      )}
    </>
  );
}

/* ---- Step 4: post-interview pipeline + insights ---- */
function Step4Pipeline({ onOpenProfile }) {
  const completed = CANDIDATES.map((c) => c.isHero
    ? { ...c, stage: "further", interview: { state: "completed", alignment: "High alignment" } }
    : { ...c });
  const [activeStage, setActiveStage] = useState("further");
  const [selected, setSelected] = useState(new Set());
  const counts = { first: 35, further: 23, offer: 0, hired: 0 };
  const toggle = (id) => setSelected((s) => { const n = new Set(s); n.has(id) ? n.delete(id) : n.add(id); return n; });

  return (
    <>
      <PipelineView
        candidates={completed} counts={counts} activeStage={activeStage} setActiveStage={(k) => { setActiveStage(k); setSelected(new Set()); }}
        selected={selected} onToggle={toggle} onToggleAll={() => {}}
        onAdvance={() => {}} onReject={() => {}}
        onOpenProfile={(c) => onOpenProfile(c, { scorecardBanner: true })}
      />
      <div className="demo-bar">
        <span style={{ maxWidth: 540, lineHeight: 1.4 }}>
          Interview analyzed — <b>High alignment</b>. Open <b>Alexis's profile</b> to see insights and the auto-filled scorecard.
        </span>
        <button className="demo-cta" onClick={() => onOpenProfile(completed.find((c) => c.isHero), { scorecardBanner: true })}>
          Open interview insights <Icon name="arrow-right" size={15} />
        </button>
      </div>
    </>
  );
}

/* ---- Step 2: emails in a browser shell; Interview questions opens as a new tab ---- */
function Step2Browser({ toast }) {
  const [tabs, setTabs] = useState([
    { id: "gmail", title: "Inbox (2) · alexis.steed — Gmail", url: "mail.google.com/mail/u/0/#inbox", fav: "gmail" },
  ]);
  const [active, setActive] = useState("gmail");
  const hasIQ = tabs.some((t) => t.id === "iq");

  const openQuestions = () => {
    setTabs((t) => t.some((x) => x.id === "iq") ? t : [...t, { id: "iq", title: "Interview questions · hireEZ", url: "app.hireez.com/projects/eam/interview-questions", fav: "hireez" }]);
    setActive("iq");
    toast("Interview questions opened in a new tab");
  };
  const closeTab = (id) => {
    setTabs((t) => {
      if (t.length <= 1) return t;
      const nt = t.filter((x) => x.id !== id);
      if (id === active) setActive(nt[nt.length - 1].id);
      return nt;
    });
  };

  return (
    <BrowserShell tabs={tabs} activeId={active} onActivate={setActive} onClose={closeTab} onNewTab={openQuestions}>
      <div style={{ flex: active === "gmail" ? 1 : "none", minHeight: 0, display: active === "gmail" ? "flex" : "none", flexDirection: "column" }}>
        <Gmail onOpenQuestions={openQuestions} onOpenResume={() => {}} toast={toast} />
      </div>
      {hasIQ && (
        <div style={{ flex: active === "iq" ? 1 : "none", minHeight: 0, display: active === "iq" ? "flex" : "none", flexDirection: "column", background: "#f7f8fa" }}>
          <InterviewQuestions />
        </div>
      )}
    </BrowserShell>
  );
}

/* ---- AIO experience: the full AI interview pipeline demo ---- */
const AIO_STEPS = [
  { n: 1, label: "Advance & schedule", sub: "Recruiter advances candidate" },
  { n: 2, label: "Emails sent", sub: "Candidate & hiring manager" },
  { n: 3, label: "Live interview", sub: "AI transcribes the conversation" },
  { n: 4, label: "Post-interview", sub: "Insights & scorecard" },
  { n: 5, label: "Summary email", sub: "Interviewer recap" },
];

function AIOExperience() {
  const [step, setStep] = useState(1);
  const [profile, setProfile] = useState(null); // { cand, scorecardBanner, initialTab }
  const [toast, setToast] = useState(null);

  useEffect(() => { if (window.lucide) window.lucide.createIcons(); });
  useEffect(() => { if (!toast) return; const t = setTimeout(() => setToast(null), 2600); return () => clearTimeout(t); }, [toast]);

  const showToast = (t) => setToast(t);
  const openProfile = (cand, opts = {}) => setProfile({ cand, ...opts });

  return (
    <div style={{ flex: 1, minHeight: 0, display: "flex", flexDirection: "column" }}>
      <StepNav step={step} steps={AIO_STEPS} onStep={(s) => { setStep(s); setProfile(null); }} />

      {step === 1 && <Step1Pipeline onOpenProfile={openProfile} onToast={showToast} />}
      {step === 2 && <Step2Browser toast={(m) => showToast({ msg: m, icon: "external-link" })} />}
      {step === 3 && <Zoom />}
      {step === 4 && <Step4Pipeline onOpenProfile={openProfile} />}
      {step === 5 && <CrmSummaryEmail hideExtension={true} />}

      {profile && (
        <ProfileDrawer
          cand={profile.cand} initialTab={profile.initialTab || "Profile"} scorecardBanner={!!profile.scorecardBanner} hideAtsSource={true}
          onClose={() => setProfile(null)}
          onAdvance={() => { setProfile(null); showToast({ msg: "Advance candidate", icon: "arrow-right" }); }}
          onReject={(c) => { setProfile(null); showToast({ msg: `${c.name} moved to rejected`, icon: "x" }); }}
          onReviewScorecard={() => showToast({ msg: "Scorecard submitted", icon: "check" })}
        />
      )}

      <Toast toast={toast} />
    </div>
  );
}

/* ---- Light one-pager embedded via auto-fit iframe (shared shell) ---- */
function DocFrame({ src, title }) {
  const ref = useRef(null);
  const [h, setH] = useState(3200);
  const fit = () => {
    try {
      const doc = ref.current && ref.current.contentDocument;
      if (doc && doc.body) setH(doc.body.scrollHeight + 4);
    } catch (e) { /* ignore */ }
  };
  useEffect(() => { const t = setTimeout(fit, 300); return () => clearTimeout(t); }, [src]);
  return (
    <div className="app-scroll nv-scroll" style={{ background: "#f7f8fa", padding: "28px 0 56px" }}>
      <div style={{ maxWidth: 980, margin: "0 auto", padding: "0 24px" }}>
        <div style={{
          background: "#fff", borderRadius: 16, border: "1px solid #e6e6e8",
          boxShadow: "0 4px 16px rgba(7,7,7,.06)", overflow: "hidden",
        }}>
          <iframe
            ref={ref} src={src} title={title}
            onLoad={fit}
            style={{ display: "block", width: "100%", height: h, border: "none" }}
          />
        </div>
      </div>
    </div>
  );
}

/* ---- Metaview × ATS competitive-intel brief ---- */
function MetaviewIntel() {
  return <DocFrame src="./Metaview Intel.html" title="Metaview × ATS — Integration Architecture" />;
}

/* ---- AI transcription tools competitive landscape ---- */
function TranscriptionTools() {
  return <DocFrame src="./Transcription Tools.html" title="AI Transcription Tools — Competitive Landscape" />;
}

/* ---- Top-level shell tabs ---- */
const SHELL_TABS = [
  { id: "overview", label: "Overview", icon: "file-text" },
  { id: "aio", label: "AIO (ATS built in)", icon: "sparkles" },
  { id: "crm", label: "AIO (ATS integrated)", icon: "contact-round" },
  { id: "admin", label: "Admin console", icon: "settings" },
  { id: "metaview", label: "Metaview × ATS", icon: "radar" },
  { id: "tools", label: "Competitive research", icon: "list-checks" },
];

function ShellTabs({ active, onSelect }) {
  return (
    <div style={{
      flex: "none", display: "flex", alignItems: "center", gap: 18, height: 50, padding: "0 22px",
      background: "#fff", borderBottom: "1px solid #e6e6e8",
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: 9, paddingRight: 14, borderRight: "1px solid #e6e6e8", height: 24 }}>
        <EzMark size={19} />
        <span style={{ fontSize: 13.5, fontWeight: 800, letterSpacing: "-0.2px", color: "#070707", whiteSpace: "nowrap" }}>AI in in-person meetings</span>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 2, alignSelf: "stretch" }}>
        {SHELL_TABS.map((t) => {
          const on = active === t.id;
          const special = t.id === "metaview" || t.id === "tools";
          const overview = t.id === "overview";
          return (
            <button key={t.id} onClick={() => onSelect(t.id)} style={{
              position: "relative", display: "inline-flex", alignItems: "center", gap: 7,
              border: special ? `1px solid ${on ? "#eebf56" : "#f0dcab"}` : (overview ? `1px solid ${on ? "#9fd0c4" : "#cde8e0"}` : "none"),
              background: special ? (on ? "#ffe9b8" : "#fff7e6") : (overview ? (on ? "#d2efe7" : "#e8f6f1") : "transparent"),
              cursor: "pointer", fontFamily: "inherit",
              fontSize: 13.5, fontWeight: on ? 700 : 600,
              color: special ? "#92670a" : (overview ? "#1a7f5c" : (on ? "#0071c5" : "#3c4043")),
              padding: (special || overview) ? "0 13px" : "0 14px",
              height: (special || overview) ? 32 : "100%", alignSelf: (special || overview) ? "center" : "stretch",
              borderRadius: (special || overview) ? 999 : 0, whiteSpace: "nowrap",
            }}>
              <Icon name={t.icon} size={16} color={special ? "#cb8601" : (overview ? "#1a9e6a" : (on ? "#0071c5" : "#737478"))} />
              {t.label}
              {!special && !overview && (
                <span style={{
                  position: "absolute", left: 8, right: 8, bottom: 0, height: 2.5, borderRadius: "3px 3px 0 0",
                  background: on ? "#0071c5" : "transparent",
                }} />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function App() {
  const [tab, setTab] = useState("overview");

  useEffect(() => { if (window.lucide) window.lucide.createIcons(); });

  return (
    <>
      <ShellTabs active={tab} onSelect={setTab} />
      {tab === "overview" && <Overview />}
      {tab === "aio" && <AIOExperience />}
      {tab === "crm" && <CrmPipeline />}
      {tab === "admin" && <AdminConsole />}
      {tab === "metaview" && <MetaviewIntel />}
      {tab === "tools" && <TranscriptionTools />}
    </>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
