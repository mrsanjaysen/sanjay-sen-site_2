// InterviewQuestions.jsx — EZ Agent "AI mode" interview-questions workspace
// Layout: left = candidate context · middle = agent chat · right = result canvas

const IQ_GROUPS = [
  {
    title: "Book of business & quota attainment",
    qs: [
      "Walk me through your current book of business — total ARR, number of accounts, and typical ACV. How did you attain quota over the last four quarters?",
      "Tell me about a renewal you were at risk of losing. What signals did you act on and how did it turn out?",
      "How do you forecast renewals and expansion, and how accurate has your forecast been?",
    ],
  },
  {
    title: "Strategic account management",
    qs: [
      "Walk me through how you run the customer lifecycle from onboarding through adoption, renewal, and expansion.",
      "How do you prioritize across a portfolio of 400+ accounts to focus on the highest-impact work?",
    ],
  },
  {
    title: "Stakeholder & executive engagement",
    qs: [
      "Describe a strategic value conversation you led with an executive sponsor. What was the outcome?",
      "Tell me about a time you disagreed with a customer's direction. How did you navigate it while protecting the relationship?",
    ],
  },
];

const IQ_FOCUS = ["Book of business & quota", "Strategic account management", "Stakeholder & executive engagement", "Objection handling & negotiation", "Leadership / ownership"];

const IQ_PREP = [
  { icon: "sparkles", kind: "summary", q: "Summarize this candidate", a: "Here's a quick read on " + "Alexis" + ", pulled from her resume:" },
  { icon: "message-square-quote", gated: true, view: "feedback", q: "What did past interviewers say?", a: "I pulled the feedback from each completed round. Open the card below to see it broken down by stage and interviewer." },
  { icon: "target", gated: true, q: "How does Alexis fit this role?", a: "Strong fit: customer-lifecycle ownership, renewal forecasting, and executive engagement all map directly to the EAM scorecard. Watch-outs: limited multi-product portfolio exposure, and turnaround-scenario examples stayed high-level in the last round. Net: a recommend-to-advance if this round confirms depth on expansion strategy." },
  { icon: "list-checks", gated: true, q: "What should I probe in this round?", a: "Focus on four things: (1) a concrete expansion / up-sell play she led end-to-end, (2) how she frames value with senior economic buyers, (3) a churn-risk turnaround with specifics and outcome, and (4) how she'd prioritize a 400+ account book in her first 90 days here." },
];

const chipStyle = { display: "inline-flex", alignItems: "center", gap: 7, padding: "8px 13px", border: "1px solid #e0e2e6", borderRadius: 99, background: "#fff", cursor: "pointer", fontFamily: "inherit", fontSize: 13.5, fontWeight: 600, color: "#202124" };
const IQ_EMAIL_MASK = "s\u2022\u2022\u2022\u2022@falcon.co";

/* Login gate — pulls private hireEZ data only after the interviewer signs in */
function LoginCard({ onLogin }) {
  const [digits, setDigits] = useState(["", "", "", ""]);
  const refs = [useRef(null), useRef(null), useRef(null), useRef(null)];
  const setAt = (i, v) => {
    v = v.replace(/\D/g, "").slice(-1);
    const next = digits.slice(); next[i] = v; setDigits(next);
    if (v && i < 3) refs[i + 1].current && refs[i + 1].current.focus();
    if (next.every((d) => d)) setTimeout(() => onLogin(), 180);
  };
  const onKey = (i, e) => {
    if (e.key === "Backspace" && !digits[i] && i > 0) refs[i - 1].current && refs[i - 1].current.focus();
  };
  return (
    <div style={{ display: "flex", gap: 10 }}>
      <EzMark size={18} style={{ marginTop: 2, flex: "none" }} />
      <div style={{ flex: 1, minWidth: 0, border: "1px solid #e0e2e6", borderRadius: 12, padding: "16px 18px", background: "#fff" }}>
        <div style={{ display: "inline-flex", alignItems: "center", gap: 8, fontSize: 15.5, fontWeight: 800, color: "#070707", marginBottom: 6 }}>
          <Icon name="lock" size={16} color="#0071c5" /> Enter your access code
        </div>
        <p style={{ margin: "0 0 14px", fontSize: 14, color: "#3c4043", lineHeight: 1.6 }}>
          We emailed a 4-digit code to your interview invite. Enter it to load the private candidate data — no hireEZ account needed.
        </p>
        <div style={{ display: "flex", gap: 10 }}>
          {digits.map((d, i) => (
            <input
              key={i}
              ref={refs[i]}
              value={d}
              inputMode="numeric"
              maxLength={1}
              onChange={(e) => setAt(i, e.target.value)}
              onKeyDown={(e) => onKey(i, e)}
              style={{
                width: 52, height: 60, textAlign: "center", fontSize: 26, fontWeight: 700, color: "#070707",
                fontFamily: "inherit", border: "1px solid " + (d ? "#0071c5" : "#d4d7dc"), borderRadius: 10,
                outline: "none", background: "#fff",
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

/* Google "G" mark */
function GoogleG({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" style={{ display: "block", flex: "none" }}>
      <path fill="#4285F4" d="M45.12 24.5c0-1.56-.14-3.06-.4-4.5H24v8.51h11.84c-.51 2.75-2.06 5.08-4.39 6.64v5.52h7.11c4.16-3.83 6.56-9.47 6.56-16.17z" />
      <path fill="#34A853" d="M24 46c5.94 0 10.92-1.97 14.56-5.33l-7.11-5.52c-1.97 1.32-4.49 2.1-7.45 2.1-5.73 0-10.58-3.87-12.31-9.07H4.34v5.7C7.96 41.07 15.4 46 24 46z" />
      <path fill="#FBBC05" d="M11.69 28.18C11.25 26.86 11 25.45 11 24s.25-2.86.69-4.18v-5.7H4.34C2.85 17.09 2 20.45 2 24s.85 6.91 2.34 9.88l7.35-5.7z" />
      <path fill="#EA4335" d="M24 10.75c3.23 0 6.13 1.11 8.41 3.29l6.31-6.31C34.91 4.18 29.93 2 24 2 15.4 2 7.96 6.93 4.34 14.12l7.35 5.7c1.73-5.2 6.58-9.07 12.31-9.07z" />
    </svg>
  );
}

/* Google account-chooser modal */
function GoogleLoginModal({ onClose, onSuccess }) {
  const [signing, setSigning] = useState(false);
  const choose = () => { setSigning(true); setTimeout(onSuccess, 1200); };
  return (
    <div onClick={onClose} style={{ position: "fixed", inset: 0, zIndex: 1000, background: "rgba(7,7,7,.5)", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div onClick={(e) => e.stopPropagation()} style={{ position: "relative", width: 412, background: "#fff", borderRadius: 16, boxShadow: "0 28px 72px rgba(0,0,0,.34)", overflow: "hidden", fontFamily: "Roboto, Arial, sans-serif" }}>
        {/* header */}
        <div style={{ padding: "30px 36px 18px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 18 }}>
            <GoogleG size={22} />
            <span style={{ fontSize: 15, fontWeight: 500, color: "#5f6368", letterSpacing: ".2px" }}>Sign in with Google</span>
          </div>
          <div style={{ fontSize: 22, color: "#202124", fontWeight: 400, marginBottom: 6 }}>Choose an account</div>
          <div style={{ fontSize: 14, color: "#202124" }}>to continue to <span style={{ color: "#1a73e8" }}>hireEZ</span></div>
        </div>
        {/* accounts */}
        <div style={{ padding: "4px 0 8px" }}>
          <div onClick={choose} style={{ display: "flex", alignItems: "center", gap: 14, padding: "12px 36px", cursor: "pointer" }}
            onMouseEnter={(e) => (e.currentTarget.style.background = "#f5f7fb")} onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}>
            <div style={{ width: 34, height: 34, borderRadius: 99, flex: "none", backgroundImage: "url(../assets/avatars/02.jpg)", backgroundSize: "cover", backgroundPosition: "center top" }} />
            <div style={{ minWidth: 0 }}>
              <div style={{ fontSize: 14, color: "#202124", fontWeight: 500 }}>Sanjay Sen</div>
              <div style={{ fontSize: 13, color: "#5f6368" }}>sanjay.sen@falcon.co</div>
            </div>
          </div>
          <div onClick={choose} style={{ display: "flex", alignItems: "center", gap: 14, padding: "12px 36px", cursor: "pointer" }}
            onMouseEnter={(e) => (e.currentTarget.style.background = "#f5f7fb")} onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}>
            <div style={{ width: 34, height: 34, borderRadius: 99, flex: "none", border: "1px solid #dadce0", display: "flex", alignItems: "center", justifyContent: "center", color: "#5f6368" }}>
              <Icon name="user" size={18} color="#5f6368" />
            </div>
            <div style={{ fontSize: 14, color: "#202124", fontWeight: 500 }}>Use another account</div>
          </div>
        </div>
        {/* footer note */}
        <div style={{ padding: "16px 36px 28px" }}>
          <p style={{ margin: 0, fontSize: 12, color: "#5f6368", lineHeight: 1.5 }}>
            To continue, Google will share your name, email address and profile picture with hireEZ.
          </p>
        </div>
        {/* signing-in overlay */}
        {signing && (
          <div style={{ position: "absolute", inset: 0, background: "rgba(255,255,255,.92)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 16 }}>
            <span style={{ display: "inline-flex", animation: "nvSpin 1s linear infinite" }}><GoogleG size={30} /></span>
            <span style={{ fontSize: 14, color: "#5f6368" }}>Signing in…</span>
          </div>
        )}
      </div>
    </div>
  );
}

function NoteIcon({ hasNote }) {
  return (
    <span style={{ position: "relative", display: "inline-flex" }}>
      <Icon name="square-pen" size={17} color="#737478" />
      {hasNote && <span style={{ position: "absolute", top: -2, right: -3, width: 7, height: 7, borderRadius: 99, background: "#e85741", border: "1.5px solid #fff" }} />}
    </span>
  );
}
const iconBtnStyle = { border: "none", background: "transparent", cursor: "pointer", padding: 6, borderRadius: 7, flex: "none", display: "inline-flex" };

function QuestionCard({ id, text, note, onToggle, onNote, onDelete, interviewer }) {
  return (
    <div style={{ border: "1px solid #e0e2e6", borderRadius: 12, background: "#fff", padding: "14px 16px" }}>
      <div style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
        <p style={{ flex: 1, margin: 0, fontSize: 15, color: "#202124", lineHeight: 1.55 }}>{text}</p>
        {interviewer && <button title="Delete" onClick={() => onDelete(id)} style={iconBtnStyle}><Icon name="trash-2" size={17} color="#9aa0a6" /></button>}
      </div>
      {note.open && (
        <div className="nv-fade-up" style={{ marginTop: 12 }}>
          <div style={{ position: "relative" }}>
            <textarea value={note.text} onChange={(e) => onNote(id, e.target.value)} placeholder="Take notes" autoFocus style={{
              width: "100%", minHeight: 110, resize: "vertical", border: "1px solid #2764FC", borderRadius: 10, padding: "12px 36px 12px 14px",
              fontFamily: "inherit", fontSize: 14.5, color: "#202124", outline: "none", boxShadow: "0 0 0 3px rgba(39,100,252,.12)",
            }} />
            <button onClick={() => onToggle(id)} title="Close" style={{ position: "absolute", top: 8, right: 8, width: 28, height: 28, border: "none", background: "transparent", cursor: "pointer", borderRadius: 7, display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
              <Icon name="x" size={17} color="#5f6368" />
            </button>
          </div>
          <div style={{ fontSize: 12.5, color: "#9aa0a6", marginTop: 6 }}>Notes will be autosaved</div>
        </div>
      )}
    </div>
  );
}

const IQ_FOLLOWUPS = [
  { q: "Walk me through one specific churn-risk account end-to-end — the signals, your actions, and the measurable outcome.", stage: "Hiring manager screen", interviewer: "Sanjay Sen", context: "Mentioned a churn-risk turnaround but kept it high-level — probe for depth and numbers." },
  { q: "Give a concrete example of a multi-product expansion you personally drove, including the numbers.", stage: "Recruiter screen", interviewer: "Priya Nair", context: "Expansion playbook read strong on process but light on a real, owned example." },
  { q: "How would you adapt your motion moving from a mid-market to a 400+ enterprise book?", stage: "Panel interview", interviewer: "Marcus Lee", context: "Panel flagged limited exposure to large enterprise ACVs." },
];

/* The questions document — shared by the canvas and by kitMode (interview-kit drawer) */
function QuestionsDoc({ notes, toggleNote, setNote, showHeader, interviewer }) {
  const [deleted, setDeleted] = useState(() => new Set());
  const removeQ = (id) => setDeleted((prev) => { const n = new Set(prev); n.add(id); return n; });
  let idx = 0;
  return (
    <>
      {showHeader && (
        <>
          <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between" }}>
            <h1 style={{ margin: 0, fontSize: 24, fontWeight: 800, color: "#070707", letterSpacing: "-0.3px" }}>Interview questions</h1>
          </div>
          <p style={{ margin: "8px 0 26px", fontSize: 14.5, color: "#737478", lineHeight: 1.5, maxWidth: 560 }}>
            Generated by EZ Agent based on job description, candidate profile, past interview feedback and current round scorecard.
          </p>
        </>
      )}
      {IQ_GROUPS.map((g) => (
        <div key={g.title} style={{ marginBottom: 30 }}>
          <div style={{ fontSize: 18, fontWeight: 800, color: "#070707", marginBottom: 14 }}>{g.title}</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {g.qs.map((q) => { const id = "q" + (idx++); return deleted.has(id) ? null : <QuestionCard key={id} id={id} text={q} note={notes[id] || { open: false, text: "" }} onToggle={toggleNote} onNote={setNote} onDelete={removeQ} interviewer={interviewer} />; })}
          </div>
        </div>
      ))}

      {/* follow-ups derived from earlier rounds */}
      <div style={{ marginBottom: 30 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 9, marginBottom: 6 }}>
          <Icon name="rotate-ccw" size={17} color="#0071c5" />
          <span style={{ fontSize: 18, fontWeight: 800, color: "#070707" }}>Follow-up from past interviews</span>
        </div>
        <p style={{ margin: "0 0 14px", fontSize: 13.5, color: "#737478", lineHeight: 1.5, maxWidth: 580 }}>
          EZ Agent surfaced these to close gaps and probe threads left open in earlier rounds.
        </p>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {IQ_FOLLOWUPS.map((f) => { const id = "f" + (idx++); return deleted.has(id) ? null : (
            <div key={id} style={{ border: "1px solid #d6e6f5", borderRadius: 12, background: "#f7fbff", padding: "14px 16px" }}>
              <div style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
                <p style={{ flex: 1, margin: 0, fontSize: 15, color: "#202124", lineHeight: 1.55 }}>{f.q}</p>
                <button title="Delete" onClick={() => removeQ(id)} style={iconBtnStyle}><Icon name="trash-2" size={17} color="#9aa0a6" /></button>
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 8, marginTop: 11 }}>
                <span style={{ display: "inline-flex", alignItems: "center", gap: 6, fontSize: 12, fontWeight: 600, color: "#2768b3", background: "#e6f0fb", padding: "3px 10px", borderRadius: 99 }}>
                  <Icon name="layers" size={12} color="#2768b3" /> {f.stage} · {f.interviewer}
                </span>
              </div>
              <div style={{ marginTop: 10, paddingTop: 10, borderTop: "1px dashed #d6e6f5" }}>
                <span style={{ fontSize: 12.5, color: "#5f6368", lineHeight: 1.5 }}><b style={{ color: "#3c4043" }}>Context:</b> {f.context}</span>
              </div>
            </div>
          ); })}
        </div>
      </div>
    </>
  );
}

/* Mini preview thumbnail shown inside the chat result card */
function DocThumb() {
  return (
    <div style={{ width: 92, height: 64, flex: "none", borderRadius: 8, border: "1px solid #e6e6e8", background: "#fff", padding: 9, display: "flex", flexDirection: "column", gap: 5, overflow: "hidden" }}>
      <div style={{ height: 6, width: "55%", borderRadius: 3, background: "#cfd6e4" }} />
      <div style={{ height: 4, width: "92%", borderRadius: 3, background: "#eceef2" }} />
      <div style={{ height: 4, width: "80%", borderRadius: 3, background: "#eceef2" }} />
      <div style={{ height: 4, width: "88%", borderRadius: 3, background: "#eceef2" }} />
      <div style={{ height: 4, width: "60%", borderRadius: 3, background: "#eceef2" }} />
    </div>
  );
}

/* Result card in the chat thread — opens the canvas */
function ChatResultCard({ title, subtitle, onOpen, active, onDownload }) {
  return (
    <div onClick={onOpen} style={{ border: "1px solid " + (active ? "#0071c5" : "#e0e2e6"), borderRadius: 12, background: active ? "#f5faff" : "#fff", padding: "16px 18px", marginTop: 14, maxWidth: 540, cursor: "pointer", transition: "border-color .15s, background .15s" }}
      onMouseEnter={(e) => (e.currentTarget.style.borderColor = "#0071c5")} onMouseLeave={(e) => (e.currentTarget.style.borderColor = active ? "#0071c5" : "#e0e2e6")}>
      <div style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 15.5, fontWeight: 800, color: "#070707", marginBottom: 4 }}>{title}</div>
          <div style={{ fontSize: 13, color: "#737478" }}>{subtitle}</div>
          {onDownload && <button title="Download" onClick={(e) => { e.stopPropagation(); onDownload(); }} style={{ ...iconBtnStyle, marginTop: 8, marginLeft: -6 }}><Icon name="download" size={16} color="#737478" /></button>}
        </div>
        <DocThumb />
      </div>
    </div>
  );
}

/* Agent reply heading with the EZ flower mark */
function AgentLine({ children }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 9, marginBottom: 10 }}>
      <EzMark size={18} />
      <span style={{ fontSize: 16.5, fontWeight: 800, color: "#070707" }}>{children}</span>
    </div>
  );
}

const IQ_FEEDBACK = [
  { stage: "Recruiter screen", date: "Apr 2, 2026", name: "Priya Nair", role: "Senior Recruiter", initials: "PN", verdict: "Strong yes", tone: "pos",
    summary: "Polished communicator with a crisp quota-attainment story across the last four quarters. Compensation expectations aligned; available within 4 weeks.",
    strengths: ["Clear, quantified quota narrative", "Genuine enthusiasm for the territory"],
    flags: ["Wants clarity on travel expectations"] },
  { stage: "First round", date: "Apr 6, 2026", name: "Maya Chen", role: "Sales Director", initials: "MC", verdict: "Yes", tone: "pos",
    summary: "Strong on account strategy and the renewal motion — walked through a 480+ account book at 93%+ gross renewal with a structured operating cadence.",
    strengths: ["Structured account planning", "Reliable renewal forecasting"],
    flags: ["Probe multi-product / portfolio expansion", "Senior-stakeholder value framing was light"] },
  { stage: "Peer interview", date: "Apr 8, 2026", name: "Devin Park", role: "Enterprise AE", initials: "DP", verdict: "Lean yes", tone: "mix",
    summary: "Collaborative and coachable, with good cross-functional examples across CS and Solutions. Fewer net-new expansion stories than expected for the level.",
    strengths: ["Strong cross-functional partnership", "Coachable, low ego"],
    flags: ["Turnaround examples stayed high-level"] },
];

function fbVerdictStyle(tone) {
  if (tone === "pos") return { color: "#1a7f4b", background: "#e3f6ec" };
  if (tone === "mix") return { color: "#b7791f", background: "#fff4dc" };
  return { color: "#c0392b", background: "#fbe9e7" };
}

function FbList({ icon, color, label, items }) {
  return (
    <div style={{ flex: 1, minWidth: 160 }}>
      <div style={{ display: "inline-flex", alignItems: "center", gap: 7, fontSize: 12.5, fontWeight: 800, color, marginBottom: 10 }}>
        <Icon name={icon} size={15} color={color} /> {label}
      </div>
      {items.map((t, i) => (
        <div key={i} style={{ display: "flex", gap: 9, marginBottom: 7 }}>
          <span style={{ width: 5, height: 5, borderRadius: 99, background: color, marginTop: 7, flex: "none" }} />
          <span style={{ fontSize: 13.5, color: "#3c4043", lineHeight: 1.5 }}>{t}</span>
        </div>
      ))}
    </div>
  );
}

function FeedbackDoc() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      {IQ_FEEDBACK.map((f) => {
        const vs = fbVerdictStyle(f.tone);
        return (
          <div key={f.stage} style={{ background: "#fff", border: "1px solid #e6e6e8", borderRadius: 14, padding: "20px 22px" }}>
            <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 12, marginBottom: 14 }}>
              <div>
                <div style={{ fontSize: 17, fontWeight: 800, color: "#070707" }}>{f.stage}</div>
                <div style={{ fontSize: 12.5, color: "#9aa0a6", marginTop: 2 }}>{f.date}</div>
              </div>
              <span style={{ fontSize: 12.5, fontWeight: 700, padding: "5px 12px", borderRadius: 99, color: vs.color, background: vs.background, whiteSpace: "nowrap" }}>{f.verdict}</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
              <Avatar initials={f.initials} size={34} />
              <div style={{ fontSize: 13.5, color: "#202124" }}><b style={{ fontWeight: 700 }}>{f.name}</b> <span style={{ color: "#737478" }}>· {f.role}</span></div>
            </div>
            <p style={{ margin: "0 0 16px", fontSize: 14, color: "#3c4043", lineHeight: 1.6 }}>{f.summary}</p>
            <div style={{ display: "flex", gap: 24, flexWrap: "wrap", paddingTop: 4, borderTop: "1px solid #f1f3f4" }}>
              <div style={{ flex: 1, minWidth: 160, paddingTop: 14 }}><FbList icon="circle-check" color="#1a7f4b" label="Strengths" items={f.strengths} /></div>
              <div style={{ flex: 1, minWidth: 160, paddingTop: 14 }}><FbList icon="flag" color="#b7791f" label="Watch-outs" items={f.flags} /></div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

const IQ_SUMMARY = {
  facts: [
    ["Role", "Customer Success Manager - Key Accounts · AppFolio, Inc."],
    ["Experience", "8+ years in B2B account management"],
    ["Book of business", "480+ accounts · ~$12M ARR"],
    ["Renewals", "93%+ gross renewal rate"],
    ["Stage", "Further (final) round · Enterprise Account Manager"],
  ],
  strengths: ["Structured account planning & operating cadence", "Reliable renewal forecasting", "Credible executive / C-level relationships"],
};

function SummaryBlock() {
  return (
    <div style={{ marginTop: 12, border: "1px solid #e0e2e6", borderRadius: 12, padding: "16px 18px", maxWidth: 540, background: "#fff" }}>
      <div style={{ fontSize: 15, fontWeight: 800, color: "#070707", marginBottom: 12 }}>Alexis Steed</div>
      <div style={{ display: "grid", gridTemplateColumns: "auto 1fr", columnGap: 18, rowGap: 9, marginBottom: 16 }}>
        {IQ_SUMMARY.facts.map(([k, v]) => (
          <React.Fragment key={k}>
            <span style={{ fontSize: 13, color: "#9aa0a6", whiteSpace: "nowrap" }}>{k}</span>
            <span style={{ fontSize: 13.5, color: "#202124", fontWeight: 600 }}>{v}</span>
          </React.Fragment>
        ))}
      </div>
      <div style={{ fontSize: 12, fontWeight: 800, letterSpacing: ".05em", textTransform: "uppercase", color: "#1a7f4b", marginBottom: 9 }}>Top strengths</div>
      {IQ_SUMMARY.strengths.map((s, i) => (
        <div key={i} style={{ display: "flex", gap: 9, marginBottom: 6 }}>
          <span style={{ width: 5, height: 5, borderRadius: 99, background: "#1a9e6a", marginTop: 7, flex: "none" }} />
          <span style={{ fontSize: 13.5, color: "#3c4043", lineHeight: 1.5 }}>{s}</span>
        </div>
      ))}
    </div>
  );
}

function LeftSection({ title, children, mt = 26 }) {
  return (
    <div style={{ marginTop: mt }}>
      <div style={{ fontSize: 13, fontWeight: 800, letterSpacing: "0.04em", textTransform: "uppercase", color: "#9aa0a6", marginBottom: 10 }}>{title}</div>
      {children}
    </div>
  );
}

/* Print-ready PDF view of the interview questions — candidate + stage reference */
function QuestionsPdf({ cand, onClose }) {
  useEffect(() => { if (window.lucide) window.lucide.createIcons(); }, []);
  const total = IQ_GROUPS.reduce((n, g) => n + g.qs.length, 0);
  let qn = 0;
  return (
    <div className="iq-pdf-backdrop" style={{ position: "fixed", inset: 0, zIndex: 120, background: "rgba(7,7,7,.55)", display: "flex", flexDirection: "column", alignItems: "center", overflow: "auto", padding: "28px 20px 60px" }}>
      <style>{`@media print {
        body * { visibility: hidden !important; }
        .iq-pdf-sheet, .iq-pdf-sheet * { visibility: visible !important; }
        .iq-pdf-sheet { position: absolute !important; left: 0; top: 0; width: 100% !important; box-shadow: none !important; border: none !important; margin: 0 !important; }
        .iq-pdf-chrome { display: none !important; }
        @page { size: A4; margin: 18mm 16mm; }
      }`}</style>

      {/* toolbar (not printed) */}
      <div className="iq-pdf-chrome" style={{ width: 760, maxWidth: "100%", display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
        <span style={{ display: "inline-flex", alignItems: "center", gap: 8, color: "#fff", fontSize: 13.5, fontWeight: 600 }}>
          <Icon name="file-text" size={16} color="#fff" /> Interview questions · PDF preview
        </span>
        <div style={{ display: "flex", gap: 10 }}>
          <button onClick={() => window.print()} style={{ display: "inline-flex", alignItems: "center", gap: 8, border: "none", cursor: "pointer", fontFamily: "inherit", background: "#0071c5", color: "#fff", fontSize: 13.5, fontWeight: 700, padding: "0 18px", height: 38, borderRadius: 8 }}>
            <Icon name="download" size={15} color="#fff" /> Download PDF
          </button>
          <button onClick={onClose} title="Close" style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: 38, height: 38, border: "none", cursor: "pointer", background: "rgba(255,255,255,.16)", borderRadius: 8 }}>
            <Icon name="x" size={17} color="#fff" />
          </button>
        </div>
      </div>

      {/* the sheet */}
      <div className="iq-pdf-sheet" style={{ width: 760, maxWidth: "100%", background: "#fff", borderRadius: 4, boxShadow: "0 20px 60px rgba(7,7,7,.4)", padding: "48px 56px 56px", color: "#202124" }}>
        {/* header */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderBottom: "2px solid #131b2a", paddingBottom: 18, marginBottom: 24 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <img src="../assets/ez-logo.png" alt="hireEZ" width={30} height={30} style={{ borderRadius: 7, display: "block" }} />
            <span style={{ fontSize: 19, fontWeight: 800, color: "#070707", letterSpacing: "-.3px" }}>hireEZ</span>
          </div>
          <div style={{ textAlign: "right", fontSize: 11.5, color: "#737478", lineHeight: 1.5 }}>
            <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: ".06em", textTransform: "uppercase", color: "#0071c5" }}>Interview questions</div>
            <div>Generated by EZ Agent</div>
          </div>
        </div>

        <h1 style={{ margin: "0 0 18px", fontSize: 24, fontWeight: 800, color: "#070707", letterSpacing: "-.4px" }}>Interview question sheet</h1>

        {/* candidate + stage reference */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px 28px", border: "1px solid #e6e6e8", borderRadius: 8, padding: "16px 18px", marginBottom: 30, fontSize: 13 }}>
          <div><div style={{ fontSize: 10.5, fontWeight: 700, letterSpacing: ".05em", textTransform: "uppercase", color: "#939499", marginBottom: 3 }}>Candidate</div><div style={{ fontWeight: 700, color: "#070707" }}>{cand.name}</div><div style={{ color: "#737478", fontSize: 12.5 }}>{cand.title} · {cand.company}</div></div>
          <div><div style={{ fontSize: 10.5, fontWeight: 700, letterSpacing: ".05em", textTransform: "uppercase", color: "#939499", marginBottom: 3 }}>Role</div><div style={{ fontWeight: 700, color: "#070707" }}>Enterprise Account Manager</div><div style={{ color: "#737478", fontSize: 12.5 }}>East region</div></div>
          <div><div style={{ fontSize: 10.5, fontWeight: 700, letterSpacing: ".05em", textTransform: "uppercase", color: "#939499", marginBottom: 3 }}>Interview stage</div><div style={{ fontWeight: 700, color: "#070707" }}>Further round</div><div style={{ color: "#737478", fontSize: 12.5 }}>Mon, Jun 22, 2026 · 2:00–2:30 PM EDT</div></div>
          <div><div style={{ fontSize: 10.5, fontWeight: 700, letterSpacing: ".05em", textTransform: "uppercase", color: "#939499", marginBottom: 3 }}>Interviewer</div><div style={{ fontWeight: 700, color: "#070707" }}>Sanjay Sen</div><div style={{ color: "#737478", fontSize: 12.5 }}>Hiring manager</div></div>
        </div>

        {/* questions by focus area */}
        {IQ_GROUPS.map((g) => (
          <div key={g.title} style={{ marginBottom: 26, breakInside: "avoid" }}>
            <div style={{ fontSize: 15, fontWeight: 800, color: "#070707", marginBottom: 12, paddingBottom: 6, borderBottom: "1px solid #e6e6e8" }}>{g.title}</div>
            {g.qs.map((q) => {
              qn += 1;
              return (
                <div key={q} style={{ display: "flex", gap: 12, marginBottom: 16, breakInside: "avoid" }}>
                  <span style={{ flex: "none", width: 24, height: 24, borderRadius: 99, background: "#eef5fc", color: "#0071c5", fontSize: 12, fontWeight: 800, display: "inline-flex", alignItems: "center", justifyContent: "center" }}>{qn}</span>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 14, color: "#202124", lineHeight: 1.55, marginBottom: 10 }}>{q}</div>
                    <div style={{ borderBottom: "1px dashed #d4d7dc", height: 18 }} />
                    <div style={{ borderBottom: "1px dashed #d4d7dc", height: 18 }} />
                  </div>
                </div>
              );
            })}
          </div>
        ))}

        {/* follow-up from past interviews */}
        <div style={{ marginBottom: 26, breakInside: "avoid" }}>
          <div style={{ fontSize: 15, fontWeight: 800, color: "#070707", marginBottom: 12, paddingBottom: 6, borderBottom: "1px solid #e6e6e8" }}>Follow-up from past interviews</div>
          {IQ_FOLLOWUPS.map((f) => {
            qn += 1;
            return (
              <div key={f.q} style={{ display: "flex", gap: 12, marginBottom: 16, breakInside: "avoid" }}>
                <span style={{ flex: "none", width: 24, height: 24, borderRadius: 99, background: "#eef5fc", color: "#0071c5", fontSize: 12, fontWeight: 800, display: "inline-flex", alignItems: "center", justifyContent: "center" }}>{qn}</span>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 14, color: "#202124", lineHeight: 1.55, marginBottom: 6 }}>{f.q}</div>
                  <div style={{ fontSize: 11.5, color: "#737478", marginBottom: 4 }}><b style={{ color: "#3c4043" }}>From:</b> {f.stage} · {f.interviewer}</div>
                  <div style={{ fontSize: 11.5, color: "#737478", marginBottom: 10 }}><b style={{ color: "#3c4043" }}>Context:</b> {f.context}</div>
                  <div style={{ borderBottom: "1px dashed #d4d7dc", height: 18 }} />
                  <div style={{ borderBottom: "1px dashed #d4d7dc", height: 18 }} />
                </div>
              </div>
            );
          })}
        </div>

        {/* footer */}
        <div style={{ borderTop: "1px solid #e6e6e8", marginTop: 30, paddingTop: 14, display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: 11, color: "#939499" }}>
          <span>{total + IQ_FOLLOWUPS.length} questions · 3 focus areas + follow-ups · Generated by EZ Agent</span>
          <span>Confidential · hireEZ</span>
        </div>
      </div>
    </div>
  );
}

function InterviewQuestions({ kitMode = false }) {
  const [notes, setNotes] = useState({});
  const [pdfOpen, setPdfOpen] = useState(false);
  const [leftCollapsed, setLeftCollapsed] = useState(true);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [canvasRender, setCanvasRender] = useState(true);
  const [closing, setClosing] = useState(false);
  const [midWidth, setMidWidth] = useState(460);
  const [sel, setSel] = useState(new Set());
  useEffect(() => { if (window.lucide) window.lucide.createIcons(); });
  const openCanvas = () => { setClosing(false); setCanvasRender(true); };
  const closeCanvas = () => { setClosing(true); setTimeout(() => { setCanvasRender(false); setClosing(false); }, 280); };
  const onDragStart = (e) => {
    e.preventDefault();
    const startX = e.clientX, startW = midWidth;
    const onMove = (ev) => setMidWidth(Math.max(360, Math.min(720, startW + (ev.clientX - startX))));
    const onUp = () => { document.removeEventListener("mousemove", onMove); document.removeEventListener("mouseup", onUp); document.body.style.cursor = ""; document.body.style.userSelect = ""; };
    document.addEventListener("mousemove", onMove); document.addEventListener("mouseup", onUp);
    document.body.style.cursor = "col-resize"; document.body.style.userSelect = "none";
  };

  const cand = HERO_IQ;
  const toggleNote = (id) => setNotes((n) => ({ ...n, [id]: { open: !(n[id]?.open), text: n[id]?.text || "" } }));
  const setNote = (id, text) => setNotes((n) => ({ ...n, [id]: { open: true, text } }));
  const toggleFocus = (o) => setSel((s) => { const n = new Set(s); n.has(o) ? n.delete(o) : n.add(o); return n; });
  const [thread, setThread] = useState([]);
  const [input, setInput] = useState("");
  const [refineOpen, setRefineOpen] = useState(false);
  const [verified, setVerified] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const completeLogin = () => {
    setLoginOpen(false);
    setVerified(true);
    // agent resumes generating the gated answer
    setThread((t) => t.map((it) => (it.gated ? { ...it, loading: true } : it)));
    setTimeout(() => setThread((t) => t.map((it) => (it.gated ? { ...it, loading: false } : it))), 1300);
  };
  const [canvasView, setCanvasView] = useState("questions");
  const [meetingState, setMeetingState] = useState("upcoming");
  const [asked, setAsked] = useState(() => new Set());
  const askIdRef = useRef(0);
  const first = cand.name.split(" ")[0];
  const openQuestions = () => { setCanvasView("questions"); openCanvas(); };
  const openFeedback = () => { setCanvasView("feedback"); openCanvas(); };
  const ask = (q, a, gated = false, view = null, kind = null) => {
    const id = ++askIdRef.current;
    setAsked((s) => { const n = new Set(s); n.add(q); return n; });
    closeCanvas();
    setThread((t) => [...t, { id, q, a, gated, view, kind, loading: true }]);
    setTimeout(() => setThread((t) => t.map((it) => (it.id === id ? { ...it, loading: false } : it))), 1200);
  };
  useEffect(() => {
    const last = thread[thread.length - 1];
    if (!last || last.loading) return;
    if (last.view && (!last.gated || verified)) { setCanvasView(last.view); openCanvas(); }
  }, [thread, verified]);
  const send = () => { const v = input.trim(); if (!v) return; ask(v, "Based on " + first + "'s profile, past interview feedback and the job description — here's what stands out. Ask me to go deeper on any thread.", true); setInput(""); };

  // kitMode: just the questions doc inside the interview-kit drawer
  if (kitMode) {
    return (
      <div className="nv-scroll" style={{ flex: 1, minHeight: 0, overflow: "auto", padding: "0 40px 40px" }}>
        <div style={{ background: "#fff", border: "1px solid #e6e6e8", borderRadius: 16, padding: "28px 32px", maxWidth: 900, margin: "0 auto" }}>
          <QuestionsDoc notes={notes} toggleNote={toggleNote} setNote={setNote} showHeader interviewer />
        </div>
      </div>
    );
  }

  const composer = (
    <div style={{ flex: "none", padding: "14px 20px 18px" }}>
      <div style={{ border: "1px solid #e0e2e6", borderRadius: 16, background: "#fff", padding: "12px 14px", boxShadow: "0 1px 2px rgba(7,7,7,.04)" }}>
        <input value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") send(); }} placeholder={"Ask anything about " + first + " — profile, past feedback, the role\u2026"} style={{ width: "100%", border: "none", outline: "none", background: "transparent", fontSize: 14.5, color: "#202124", marginBottom: 12 }} />
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <button title="Attach" style={{ width: 30, height: 30, borderRadius: 99, border: "1px solid #e0e2e6", background: "#fff", cursor: "pointer", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
            <Icon name="plus" size={16} color="#5f6368" />
          </button>
          <div style={{ flex: 1 }} />
          <button title="Voice" style={{ ...iconBtnStyle, padding: 4 }}><Icon name="mic" size={18} color="#737478" /></button>
          <button title="Send" onClick={send} style={{ width: 32, height: 32, borderRadius: 99, border: "none", cursor: "pointer", background: "#0071c5", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
            <Icon name="arrow-up" size={17} color="#fff" />
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <>
      <div style={{ flex: 1, minHeight: 0, display: "flex", flexDirection: "row", background: "#fff", minWidth: 0, overflow: "hidden" }}>

        {/* ───── LEFT: candidate context ───── */}
        {leftCollapsed ? (
          <aside style={{ width: 68, flex: "none", borderRight: "1px solid #ededf0", display: "flex", flexDirection: "column", alignItems: "center", background: "#fcfcfd", padding: "14px 0" }}>
            <button title="Expand panel" onClick={() => setLeftCollapsed(false)} style={{ border: "none", background: "transparent", cursor: "pointer", padding: 8, borderRadius: 8, display: "inline-flex" }}>
              <Icon name="panel-left-open" size={18} color="#9aa0a6" />
            </button>
            <div style={{ width: 32, height: 1, background: "#ededf0", margin: "12px 0 16px" }} />
            {/* candidate avatar */}
            <button title={cand.name + " · " + cand.title} onClick={() => setResumeOpen(true)} style={{ border: "none", background: "transparent", cursor: "pointer", padding: 0, display: "inline-flex", marginBottom: 18 }}>
              <Avatar src={cand.avatar} size={40} />
            </button>
            {/* job */}
            <span title="Enterprise Account Manager · East region" style={{ width: 38, height: 38, borderRadius: 10, background: "#f0f1f3", display: "inline-flex", alignItems: "center", justifyContent: "center", marginBottom: 18 }}>
              <Icon name="briefcase" size={17} color="#5f6368" />
            </span>
            {/* meeting countdown */}
            <div title="Further round interview · in 2 days" style={{ position: "relative", display: "inline-flex", marginBottom: 18 }}>
              <span style={{ width: 38, height: 38, borderRadius: 10, background: "#e8f1fb", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
                <Icon name="calendar" size={18} color="#0071c5" />
              </span>
              <span style={{ position: "absolute", top: -6, right: -6, minWidth: 18, height: 18, padding: "0 4px", borderRadius: 99, background: "#0071c5", color: "#fff", fontSize: 10.5, fontWeight: 800, display: "inline-flex", alignItems: "center", justifyContent: "center", border: "1.5px solid #fcfcfd" }}>2d</span>
            </div>
            {/* interviewer */}
            <div title="Sanjay Sen · Hiring manager" style={{ display: "inline-flex" }}>
              <Avatar src="../assets/avatars/04.jpg" size={32} />
            </div>
          </aside>
        ) : (
        <aside style={{ width: 300, flex: "none", borderRight: "1px solid #ededf0", display: "flex", flexDirection: "column", background: "#fcfcfd" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "16px 20px 14px", flex: "none" }}>
            <span style={{ fontSize: 16, fontWeight: 800, color: "#070707" }}>Candidate</span>
            <button title="Collapse panel" onClick={() => setLeftCollapsed(true)} style={{ border: "none", background: "transparent", cursor: "pointer", padding: 4, borderRadius: 7, display: "inline-flex" }}>
              <Icon name="panel-left-close" size={18} color="#9aa0a6" />
            </button>
          </div>
          <div className="nv-scroll" style={{ flex: 1, minHeight: 0, overflow: "auto", padding: "4px 20px 24px" }}>
            {/* candidate */}
            <div style={{ display: "flex", gap: 12 }}>
              <Avatar src={cand.avatar} size={46} />
              <div style={{ minWidth: 0 }}>
                <div style={{ fontSize: 15.5, fontWeight: 800, color: "#070707" }}>{cand.name}</div>
                <div style={{ fontSize: 12.5, color: "#3c4043", lineHeight: 1.4 }}>{cand.title} <span style={{ color: "#737478" }}>@{cand.company}</span></div>
                <a href="#" onClick={(e) => { e.preventDefault(); setResumeOpen(true); }} style={{ fontSize: 13, fontWeight: 600, display: "inline-block", marginTop: 4 }}>View resume</a>
              </div>
            </div>

            <LeftSection title="Project">
              <div style={{ fontSize: 14, color: "#3c4043", lineHeight: 1.5 }}>Enterprise Account Manager for the East region.</div>
              <a href="#" onClick={(e) => e.preventDefault()} style={{ display: "inline-flex", alignItems: "center", gap: 5, fontSize: 13.5, fontWeight: 600, marginTop: 8 }}>Job description <Icon name="external-link" size={14} /></a>
            </LeftSection>

            <LeftSection title="Meeting">
              <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 6, fontSize: 10.5, fontWeight: 700, letterSpacing: ".06em", textTransform: "uppercase", color: "#b06a00" }}>
                <Icon name="flask-conical" size={12} /> Demo only · preview state
              </div>
              <div style={{ display: "inline-flex", padding: 2, gap: 2, background: "#fff7e6", border: "1px dashed #e0b64d", borderRadius: 8, marginBottom: 12 }}>
                {[["upcoming", "Upcoming"], ["ongoing", "Ongoing"], ["ended", "Ended"]].map(([k, label]) => (
                  <button key={k} onClick={() => setMeetingState(k)} style={{ border: "none", cursor: "pointer", fontSize: 12, fontWeight: 600, padding: "4px 9px", borderRadius: 6, background: meetingState === k ? "#fff" : "transparent", color: meetingState === k ? "#202124" : "#8a6d3b", boxShadow: meetingState === k ? "0 1px 2px rgba(7,7,7,.12)" : "none" }}>{label}</button>
                ))}
              </div>

              {meetingState === "upcoming" && (<>
                <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "#e8f1fb", color: "#0071c5", fontSize: 13, fontWeight: 600, padding: "7px 11px", borderRadius: 8, marginBottom: 12 }}>
                  <Icon name="calendar" size={15} /> Interview starts in <b>2 days</b>
                </div>
                <div style={{ fontSize: 13.5, color: "#202124" }}>Further round interview</div>
                <div style={{ fontSize: 13.5, color: "#202124", marginTop: 2 }}>Mon, Jun 22, 2026 · 2:00–2:30 PM (EDT)</div>
                <a href="#" onClick={(e) => e.preventDefault()} style={{ fontSize: 13, fontWeight: 600, display: "inline-block", marginTop: 8 }}>View meeting</a>
              </>)}

              {meetingState === "ongoing" && (<>
                <div style={{ fontSize: 13.5, fontWeight: 700, color: "#070707", marginTop: 4 }}>Further round interview</div>
                <div style={{ fontSize: 13.5, color: "#737478", marginTop: 2 }}>Mon, Jun 22, 2026 · 2:00–2:30 PM (EDT)</div>
                <div style={{ marginTop: 12 }}>
                  <Button variant="primary" icon="video" onClick={(e) => e.preventDefault()}>Join meeting</Button>
                </div>
              </>)}

              {meetingState === "ended" && (<>
                <div style={{ display: "flex", alignItems: "center", gap: 7, color: "#5f6368", fontSize: 13, fontWeight: 600 }}>
                  <Icon name="check-circle" size={15} /> Interview ended
                  <span style={{ color: "#9aa0a6", fontWeight: 500 }}>· 32 min</span>
                </div>
                <a href="#" onClick={(e) => e.preventDefault()} style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 12, padding: "12px 14px", background: "#f5f9fe", border: "1px solid #d7e6f7", borderRadius: 10, textDecoration: "none" }}>
                  <Icon name="sparkles" size={16} color="#0071c5" style={{ flex: "none" }} />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 13.5, fontWeight: 700, color: "#070707" }}>See how they did</div>
                    <div style={{ fontSize: 12.5, color: "#737478", lineHeight: 1.4, marginTop: 2 }}>Recommendation, evidence &amp; transcript</div>
                  </div>
                  <Icon name="arrow-up-right" size={15} color="#0071c5" style={{ flex: "none" }} />
                </a>
              </>)}
            </LeftSection>

            <LeftSection title="Interviewers">
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <Avatar src="../assets/avatars/04.jpg" size={30} />
                <div style={{ fontSize: 13.5, color: "#202124" }}>Sanjay Sen <span style={{ color: "#737478" }}>· Hiring manager</span></div>
              </div>
            </LeftSection>
          </div>
        </aside>
        )}

        {/* ───── MIDDLE: EZ Agent chat ───── */}
        <section style={{ width: canvasRender ? midWidth : "auto", flex: canvasRender ? "none" : 1, minWidth: 0, display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "16px 22px 12px", flex: "none" }}>
            <span style={{ fontSize: 15.5, fontWeight: 700, color: "#070707" }}>Interview prep</span>
          </div>

          <div className="nv-scroll" style={{ flex: 1, minHeight: 0, overflow: "auto", padding: "8px 22px 8px" }}>
            <div style={{ maxWidth: canvasRender ? "none" : 760, margin: canvasRender ? "0" : "0 auto" }}>
              {/* agent greeting */}
              <div style={{ marginBottom: 22 }}>
                <AgentLine>Let's prep for your interview with {first}</AgentLine>
                <p style={{ margin: 0, fontSize: 14.5, color: "#3c4043", lineHeight: 1.65 }}>
                  I've drafted interview questions from the job description, {first}'s profile, past interview feedback and this round's scorecard — open them to review, edit and add notes. Ask me anything about {first} as you prep: I can summarize the profile, pull past interviewer feedback, or explain how they map to the role.
                </p>
                <ChatResultCard title="Interview questions" subtitle="10 questions · 3 focus areas + follow-ups · Further round" onOpen={openQuestions} active={canvasRender && canvasView === "questions"} onDownload={() => setPdfOpen(true)} />
              </div>

              {/* conversation thread */}
              {thread.map((m, i) => (
                <div key={i} style={{ marginBottom: 22 }}>
                  <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 14 }}>
                    <div style={{ background: "#f0f1f3", color: "#202124", fontSize: 14.5, lineHeight: 1.5, padding: "11px 16px", borderRadius: 18, maxWidth: "82%" }}>{m.q}</div>
                  </div>
                  {m.loading ? (
                    <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                      <EzMark size={18} style={{ flex: "none" }} />
                      <span style={{ display: "inline-flex", gap: 5 }}>
                        {[0, 1, 2].map((d) => <span key={d} style={{ width: 6, height: 6, borderRadius: 99, background: "#9aa0a6", animation: "nvPulseDot 1s " + (d * 0.15) + "s infinite" }} />)}
                      </span>
                    </div>
                  ) : m.gated && !verified ? (
                    <LoginCard onLogin={completeLogin} />
                  ) : (
                    <div style={{ display: "flex", gap: 10 }}>
                      <EzMark size={18} style={{ marginTop: 2, flex: "none" }} />
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <p style={{ margin: 0, fontSize: 14.5, color: "#3c4043", lineHeight: 1.65 }}>{m.a}</p>
                        {m.kind === "summary" && <SummaryBlock />}
                        {m.view === "feedback" && (
                          <ChatResultCard title="Past interview feedback" subtitle={IQ_FEEDBACK.length + " rounds · stage-by-stage"} onOpen={openFeedback} active={canvasRender && canvasView === "feedback"} />
                        )}
                      </div>
                    </div>
                  )}
                </div>
              ))}

              {/* suggested prompts — hidden once every directive prompt has been used */}
              {IQ_PREP.some((p) => !asked.has(p.q)) && (
                <div style={{ marginBottom: 22 }}>
                  <div style={{ fontSize: 12.5, fontWeight: 700, letterSpacing: ".04em", textTransform: "uppercase", color: "#9aa0a6", marginBottom: 10 }}>Try asking</div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                    {IQ_PREP.filter((p) => !asked.has(p.q)).map((p) => (
                      <button key={p.q} onClick={() => ask(p.q, p.a, p.gated, p.view, p.kind)} style={chipStyle}>
                        <Icon name={p.icon} size={14} color="#0071c5" /> {p.q}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* refine questions (focus areas) */}
              {refineOpen && (
                <div className="nv-fade-up" style={{ marginBottom: 16 }}>
                  <AgentLine>Let's make these sharper</AgentLine>
                  <p style={{ margin: "0 0 14px", fontSize: 14.5, color: "#3c4043", lineHeight: 1.6 }}>
                    What should this interview focus on most? Select the areas that matter and I'll regenerate.
                  </p>
                  <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 18 }}>
                    {IQ_FOCUS.map((o) => (
                      <label key={o} style={{ display: "flex", alignItems: "center", gap: 11, cursor: "pointer", fontSize: 14.5, color: "#202124" }}>
                        <Checkbox checked={sel.has(o)} onChange={() => toggleFocus(o)} /> {o}
                      </label>
                    ))}
                  </div>
                  <div style={{ display: "flex", gap: 10 }}>
                    <button onClick={() => { setRefineOpen(false); openQuestions(); }} style={{ height: 42, padding: "0 22px", border: "none", cursor: "pointer", fontFamily: "inherit", fontSize: 14.5, fontWeight: 700, color: "#fff", borderRadius: 99, background: "#0071c5" }}>Generate questions</button>
                    <button onClick={() => setRefineOpen(false)} style={{ height: 42, padding: "0 20px", border: "1px solid #e0e2e6", cursor: "pointer", fontFamily: "inherit", fontSize: 14.5, fontWeight: 600, color: "#3c4043", borderRadius: 99, background: "#fff" }}>Cancel</button>
                  </div>
                </div>
              )}
            </div>
          </div>

          {composer}
        </section>

        {/* ───── drag handle to resize the chat panel ───── */}
        {canvasRender && (
          <div onMouseDown={onDragStart} title="Drag to resize" style={{ width: 7, flex: "none", cursor: "col-resize", borderLeft: "1px solid #ededf0", transition: "border-color .15s, background .15s" }}
            onMouseEnter={(e) => { e.currentTarget.style.borderLeftColor = "#0071c5"; e.currentTarget.style.background = "rgba(0,113,197,.06)"; }}
            onMouseLeave={(e) => { e.currentTarget.style.borderLeftColor = "#ededf0"; e.currentTarget.style.background = "transparent"; }} />
        )}

        {/* ───── RIGHT: result canvas ───── */}
        {canvasRender && (
          <section style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column", background: "#fcfcfd", animation: closing ? "nvSlideOutRight .28s ease forwards" : "nvSlideInRight .3s cubic-bezier(.22,.61,.36,1)" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "16px 28px 14px", borderBottom: "1px solid #ededf0", flex: "none" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <span style={{ fontSize: 16, fontWeight: 800, color: "#070707" }}>{canvasView === "feedback" ? "Past interview feedback" : "Interview questions"}</span>
                {canvasView === "feedback"
                  ? <span style={{ fontSize: 12.5, fontWeight: 600, color: "#2768b3", background: "#e6f0fb", borderRadius: 99, padding: "3px 10px" }}>{IQ_FEEDBACK.length} rounds</span>
                  : <span style={{ fontSize: 12.5, fontWeight: 600, color: "#1a7f4b", background: "#e3f6ec", borderRadius: 99, padding: "3px 10px" }}>Ready</span>}
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <IconBtn icon="download" title="Download PDF" onClick={() => setPdfOpen(true)} />
                <IconBtn icon="x" title="Close" onClick={closeCanvas} />
              </div>
            </div>
            <div className="nv-scroll" style={{ flex: 1, minHeight: 0, overflow: "auto", padding: "26px 32px 48px" }}>
              <div style={{ maxWidth: 860 }}>
                {canvasView === "feedback" ? (
                  <>
                    <p style={{ margin: "0 0 22px", fontSize: 14.5, color: "#737478", lineHeight: 1.55, maxWidth: 620 }}>
                      Feedback from each completed round for {first}, pulled from hireEZ and summarized by EZ Agent.
                    </p>
                    <FeedbackDoc />
                  </>
                ) : (
                  <>
                    <p style={{ margin: "0 0 26px", fontSize: 14.5, color: "#737478", lineHeight: 1.55, maxWidth: 620 }}>
                      Generated by EZ Agent based on job description, candidate profile, past interview feedback and current round scorecard.
                    </p>
                    <QuestionsDoc notes={notes} toggleNote={toggleNote} setNote={setNote} showHeader={false} interviewer />
                  </>
                )}
              </div>
            </div>
          </section>
        )}
      </div>

      {resumeOpen && <ProfileDrawer cand={{ ...cand, interview: { state: "completed" } }} initialTab="Files (1)" onClose={() => setResumeOpen(false)} onAdvance={() => setResumeOpen(false)} onReject={() => setResumeOpen(false)} />}
      {loginOpen && <GoogleLoginModal onClose={() => setLoginOpen(false)} onSuccess={completeLogin} />}
      {pdfOpen && <QuestionsPdf cand={cand} onClose={() => setPdfOpen(false)} />}
    </>
  );
}

const HERO_IQ = (window.CANDIDATES || []).find((c) => c.isHero) || {
  name: "Alexis Steed", title: "Customer Success Manager - Key Accounts", company: "AppFolio, Inc.",
  loc: "Dallas, Texas, United States", avatar: "../assets/avatars/01.jpg", id: "alexis",
};

window.InterviewQuestions = InterviewQuestions;
if (window.__MOUNT_IQ) ReactDOM.createRoot(document.getElementById("root")).render(<InterviewQuestions />);
