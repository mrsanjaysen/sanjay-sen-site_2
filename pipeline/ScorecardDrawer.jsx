// ScorecardDrawer.jsx — "Submit scorecard" drawer (EZ Agent pre-filled)

const SC_MATCH = ["Not a match", "Partial match", "Good match", "Best match"];
const SC_SKILLS = [
  { name: "Book of business & quota attainment", match: "Best match", comment: "Filled by EZ agent — Confirmed 480+ accounts totaling $1.8M ARR with a 93%+ gross renewal rate. Consistently attained 105–112% of quarterly retention and expansion targets. Quantified quota attainment clearly and credibly." },
  { name: "Strategic account management", match: "Good match", comment: "Filled by EZ agent — Owns the full customer lifecycle from onboarding through adoption, renewal and expansion. Proactive, usage-based health monitoring reduced churn by ~20%. Strong, structured operating cadence." },
  { name: "Stakeholder & executive engagement", match: "Partial match", comment: "Filled by EZ agent — Built good rapport and references executive relationships, but value-proposition framing for senior stakeholders was at times unclear. Worth probing exec-level storytelling further." },
  { name: "Tools & technical fluency", match: "Partial match", comment: "Filled by EZ agent — Proficient in Salesforce and core CRM workflows; less familiar with newer enablement tooling and target-ACV modeling referenced in the role." },
  { name: "Communication & presence", match: "Good match", comment: "Filled by EZ agent — Engaged, customer-focused and articulate throughout. Answered follow-ups directly and structured responses well." },
];
const SC_VERDICTS = [
  { label: "Definitely no", tone: "#e85741" },
  { label: "No", tone: "#e85741" },
  { label: "Yes", tone: "#1a9e6a" },
  { label: "Strong yes", tone: "#1a9e6a" },
];

function MatchPill({ label, active, onClick, readOnly }) {
  if (readOnly && !active) return null;
  return (
    <button onClick={readOnly ? undefined : onClick} style={{
      border: `1px solid ${active ? "#0071c5" : "#d7d7d9"}`, cursor: readOnly ? "default" : "pointer", fontFamily: "inherit",
      background: active ? "#e9f3fd" : "#fff", color: active ? "#0071c5" : "#3c4043",
      fontSize: 13.5, fontWeight: 600, padding: "8px 18px", borderRadius: 999, whiteSpace: "nowrap",
    }}>{label}</button>
  );
}

function VerdictPill({ label, tone, active, onClick, readOnly }) {
  if (readOnly && !active) return null;
  return (
    <button onClick={readOnly ? undefined : onClick} style={{
      flex: 1, border: `1px solid ${active ? tone : "#e0e2e6"}`, cursor: readOnly ? "default" : "pointer", fontFamily: "inherit",
      background: active ? `${tone}14` : "#fff", color: tone, fontSize: 14, fontWeight: 700,
      padding: "13px 10px", borderRadius: 12,
    }}>{label}</button>
  );
}

function SkillCard({ n, skill, match, onMatch, comment, onComment, readOnly }) {
  return (
    <div style={{ border: "1px solid #e6e6e8", borderRadius: 14, padding: 22, background: "#fff" }}>
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 14, marginBottom: 16 }}>
        <div style={{ fontSize: 16.5, fontWeight: 800, color: "#070707" }}>
          <span style={{ color: "#939499", fontWeight: 700, marginRight: 8 }}>{n}.</span>{skill.name}
        </div>
        <span style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "#eaf2ff", color: "#0071c5", fontSize: 12.5, fontWeight: 700, padding: "5px 10px", borderRadius: 8, whiteSpace: "nowrap", flex: "none" }}>
          <EzMark size={13} /> Filled by EZ agent
        </span>
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginBottom: 18 }}>
        {SC_MATCH.map((m) => <MatchPill key={m} label={m} active={match === m} onClick={() => onMatch(m)} readOnly={readOnly} />)}
      </div>
      <div style={{ fontSize: 14, color: "#3c4043", marginBottom: 8 }}>Comments</div>
      {readOnly ? (
        <div style={{ width: "100%", border: "1px solid #e6e6e8", borderRadius: 10, padding: "12px 14px", fontSize: 14, color: "#3c4043", lineHeight: 1.55, background: "#f7f8fa", whiteSpace: "pre-wrap" }}>{comment}</div>
      ) : (
        <textarea value={comment} onChange={(e) => onComment(e.target.value)} style={{
          width: "100%", minHeight: 96, resize: "vertical", border: "1px solid #d7d7d9", borderRadius: 10,
          padding: "12px 14px", fontFamily: "inherit", fontSize: 14, color: "#3c4043", lineHeight: 1.55, outline: "none",
        }} />
      )}
    </div>
  );
}

function ScorecardDrawer({ cand, onClose, onSubmit, readOnly = false, initial = null, onViewInAts, hideAtsSource = false }) {
  const [matches, setMatches] = useState(() => SC_SKILLS.reduce((a, s) => ((a[s.name] = (initial && initial.matches && initial.matches[s.name]) || s.match), a), {}));
  const [comments, setComments] = useState(() => SC_SKILLS.reduce((a, s) => ((a[s.name] = (initial && initial.comments && initial.comments[s.name]) || s.comment), a), {}));
  const [verdict, setVerdict] = useState(initial ? initial.verdict : null);
  useEffect(() => { if (window.lucide) window.lucide.createIcons(); });

  return (
    <>
      <div onClick={onClose} style={{ position: "fixed", inset: 0, background: "rgba(7,7,7,.32)", zIndex: 70, animation: "nvOverlayIn 160ms ease-out" }} />
      <div className="nv-scroll" style={{
        position: "fixed", top: 0, right: 0, bottom: 0, width: 720, maxWidth: "96vw", background: "#fff",
        boxShadow: "-12px 0 48px rgba(7,7,7,.18)", zIndex: 71, display: "flex", flexDirection: "column",
        animation: "nvDrawerIn 240ms cubic-bezier(.22,.61,.36,1)",
      }}>
        {/* header */}
        <div style={{ flex: "none", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "22px 30px 16px", borderBottom: "1px solid #eef0f2" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <h2 style={{ margin: 0, fontSize: 22, fontWeight: 800, color: "#070707", letterSpacing: "-0.3px" }}>{readOnly ? "Scorecard" : "Submit scorecard"}</h2>
            {readOnly && (
              <span style={{ display: "inline-flex", alignItems: "center", gap: 5, background: "#e3fcef", color: "#1a9e6a", fontSize: 12.5, fontWeight: 700, padding: "5px 10px", borderRadius: 8, whiteSpace: "nowrap" }}>
                <Icon name="check" size={13} color="#1a9e6a" /> Submitted
              </span>
            )}
            {!hideAtsSource && (
            <span style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "#eafaf2", color: "#1a9e6a", fontSize: 12.5, fontWeight: 700, padding: "5px 10px", borderRadius: 8, whiteSpace: "nowrap" }}>
              From Greenhouse ATS
            </span>
            )}
          </div>
          <IconBtn icon="x" title="Close" onClick={onClose} />
        </div>

        {/* body */}
        <div className="nv-scroll" style={{ flex: 1, overflow: "auto", padding: "20px 30px 28px" }}>
          {!hideAtsSource && (
          <div style={{ display: "flex", gap: 10, alignItems: "flex-start", padding: "12px 14px", background: "#fdeceb", border: "1px solid #f3b9b3", borderRadius: 10, marginBottom: 20 }}>
            <Icon name="lightbulb" size={17} color="#c0392b" style={{ marginTop: 1, flex: "none" }} />
            <div style={{ fontSize: 12.5, color: "#8a2e23", lineHeight: 1.55 }}>
              <b style={{ color: "#b42318" }}>Proposed direction — not being pursued.</b> This flow assumes the hireEZ API supports pulling a pre-filled scorecard into the ATS. We are instead relying on the EZ extension to deliver a more ATS-agnostic experience.
              {onViewInAts && (
                <button onClick={onViewInAts} style={{ display: "flex", alignItems: "center", gap: 5, marginTop: 10, border: "none", background: "transparent", cursor: "pointer", fontFamily: "inherit", color: "#b42318", fontSize: 12.5, fontWeight: 700, padding: 0 }}>
                  View candidate in ATS (EZ extension) <Icon name="arrow-right" size={14} color="#b42318" />
                </button>
              )}
            </div>
          </div>
          )}
          <div style={{ fontSize: 15, fontWeight: 800, color: "#070707", marginBottom: 14 }}>Skills</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            {SC_SKILLS.map((s, i) => (
              <SkillCard key={s.name} n={i + 1} skill={s} readOnly={readOnly}
                match={matches[s.name]} onMatch={(m) => setMatches((x) => ({ ...x, [s.name]: m }))}
                comment={comments[s.name]} onComment={(c) => setComments((x) => ({ ...x, [s.name]: c }))} />
            ))}
          </div>

          {/* overall recommendation */}
          <div style={{ fontSize: 17, fontWeight: 800, color: "#070707", textAlign: "center", margin: "34px 0 16px" }}>Overall recommendation</div>
          <div style={{ border: "1px solid #e6e6e8", borderRadius: 14, padding: 24 }}>
            <div style={{ fontSize: 16, fontWeight: 800, color: "#3c4043", marginBottom: 18 }}>
              Did the candidate pass the interview? {!readOnly && <span style={{ color: "#e85741" }}>*</span>}
            </div>
            <div style={{ display: "flex", gap: 14 }}>
              {SC_VERDICTS.map((v) => <VerdictPill key={v.label} label={v.label} tone={v.tone} active={verdict === v.label} onClick={() => setVerdict(v.label)} readOnly={readOnly} />)}
            </div>
          </div>
        </div>

        {/* footer */}
        <div style={{ flex: "none", display: "flex", justifyContent: "center", gap: 12, padding: "16px 30px", borderTop: "1px solid #eef0f2" }}>
          {readOnly ? (
            <Button variant="primary" size="lg" onClick={onClose} style={{ minWidth: 200 }}>Close</Button>
          ) : (
            <>
              <Button variant="secondary" size="lg" onClick={onClose} style={{ minWidth: 120 }}>Cancel</Button>
              <Button variant="primary" size="lg" disabled={!verdict} onClick={() => verdict && onSubmit && onSubmit({ matches, comments, verdict })} style={{ minWidth: 240 }}>Submit this scorecard</Button>
            </>
          )}
        </div>
      </div>
    </>
  );
}

Object.assign(window, { ScorecardDrawer, ScSkillCard: SkillCard, ScVerdictPill: VerdictPill, SC_SKILLS, SC_MATCH, SC_VERDICTS });
