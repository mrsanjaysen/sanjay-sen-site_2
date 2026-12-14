// ProfileDrawer.jsx — full candidate profile w/ "Further round interview insight"

function gaugePolar(cx, cy, r, deg) {
  const a = (deg * Math.PI) / 180;
  return { x: cx + r * Math.cos(a), y: cy - r * Math.sin(a) };
}
function gaugeArc(cx, cy, r, a0, a1) {
  const p0 = gaugePolar(cx, cy, r, a0);
  const p1 = gaugePolar(cx, cy, r, a1);
  return `M ${p0.x} ${p0.y} A ${r} ${r} 0 0 1 ${p1.x} ${p1.y}`;
}

// Semicircular alignment gauge — red → amber → green with a marker on the arc
function AlignmentGauge({ level = "high" }) {
  const cx = 34, cy = 34, r = 25;
  const conf = {
    high: { deg: 22, label: "High alignment", c: "#1a9e6a", bg: "#e3f6ec", fg: "#1a7f4b" },
    partial: { deg: 90, label: "Partial match", c: "#e6a020", bg: "#fff4dc", fg: "#8a5c00" },
    low: { deg: 158, label: "Low alignment", c: "#e05a44", bg: "#fde9e6", fg: "#c0392b" },
  }[level];
  const m = gaugePolar(cx, cy, r, conf.deg);
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 10 }}>
      <svg width={68} height={40} viewBox="0 0 68 40" data-om-raster>
        <path d={gaugeArc(cx, cy, r, 180, 125)} stroke="#e05a44" strokeWidth="7" fill="none" strokeLinecap="round" />
        <path d={gaugeArc(cx, cy, r, 120, 62)} stroke="#e6a020" strokeWidth="7" fill="none" strokeLinecap="round" />
        <path d={gaugeArc(cx, cy, r, 57, 0)} stroke="#1a9e6a" strokeWidth="7" fill="none" strokeLinecap="round" />
        <circle cx={m.x} cy={m.y} r="5.5" fill="#fff" stroke={conf.c} strokeWidth="3" />
      </svg>
      <span style={{ fontSize: 12.5, fontWeight: 700, color: conf.fg, background: conf.bg, padding: "3px 11px", borderRadius: 99 }}>{conf.label}</span>
    </span>
  );
}

const INSIGHT_OPTS = ["Application review", "Application screening", "Phone screen", "Interview", "Assessment"];

// ---- Match analysis panel (Application review stage) ----
function MatchBar({ filled, total = 5, color = "#1a9e6a" }) {
  return (
    <div style={{ display: "flex", gap: 3, marginTop: 5 }}>
      {Array.from({ length: total }).map((_, i) => (
        <span key={i} style={{ width: 22, height: 5, borderRadius: 3, background: i < filled ? color : "#e6e6e8" }} />
      ))}
    </div>
  );
}

function MatchMetric({ icon, label, filled, color }) {
  return (
    <div>
      <div style={{ display: "inline-flex", alignItems: "center", gap: 8, fontSize: 14, fontWeight: 700, color: "#070707" }}>
        <Icon name={icon} size={16} color="#3c4043" /> {label}
      </div>
      <MatchBar filled={filled} color={color} />
    </div>
  );
}

function SkillHighlight({ name, filled, color, text, missing }) {
  return (
    <div style={{ marginBottom: 18 }}>
      <div style={{ fontSize: 14, fontWeight: 700, color: "#070707", marginBottom: 2 }}>{name}</div>
      <MatchBar filled={filled} total={5} color={color} />
      {missing ? (
        <div style={{ fontSize: 13, color: "#939499", marginTop: 10, fontStyle: "italic" }}>{text}</div>
      ) : (
        <div style={{ fontSize: 13.5, color: "#3c4043", lineHeight: 1.6, marginTop: 10, background: "#f4f6f8", borderRadius: 8, padding: "10px 12px", textDecoration: "underline", textDecorationStyle: "dotted", textDecorationColor: "#c7c9cd", textUnderlineOffset: 3 }}>{text}</div>
      )}
    </div>
  );
}

function MatchAnalysis() {
  return (
    <div style={{ border: "1px solid #d9e6f5", borderRadius: 14, padding: 20, background: "linear-gradient(180deg,#f1f8ff 0%,#ffffff 40%)" }}>
      <div style={{ display: "inline-flex", alignItems: "center", gap: 9, fontSize: 16, fontWeight: 800, color: "#070707" }}>
        <EzMark size={18} /> Match analysis
      </div>
      <div style={{ fontSize: 13, color: "#737478", lineHeight: 1.5, margin: "6px 0 16px" }}>EZ Agent compared candidate profile with Ideal candidate persona to evaluate and rank candidate</div>

      <div style={{ display: "flex", gap: 22, alignItems: "center", paddingBottom: 20, borderBottom: "1px solid #e6e6e8", marginBottom: 20 }}>
        <div style={{ flex: "none" }}><AlignmentGauge level="partial" /></div>
        <div style={{ flex: 1, display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px 28px" }}>
          <MatchMetric icon="briefcase" label="Experience" filled={4} color="#1a9e6a" />
          <MatchMetric icon="graduation-cap" label="Education" filled={5} color="#1a9e6a" />
          <MatchMetric icon="map-pin" label="Location" filled={3} color="#3b82c4" />
          <MatchMetric icon="wrench" label="Skill" filled={2} color="#e6a020" />
        </div>
      </div>

      <div style={{ fontSize: 15, fontWeight: 800, color: "#070707", marginBottom: 12 }}>Quick check</div>
      <div style={{ marginBottom: 22 }}>
        {[
          { t: "1+ years of product management and AI experience relevant", badge: null },
          { t: "Recruiting / talent acquisition industry", badge: null },
          { t: "San Francisco Bay Area", badge: null },
          { t: "Bachelor of Engineering in Information Science", badge: "Top School" },
        ].map((q, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, padding: "12px 0", borderBottom: "1px solid #eef0f2" }}>
            <Icon name="circle-check" size={16} color="#1a9e6a" />
            <span style={{ flex: 1, fontSize: 14, color: "#3c4043" }}>{q.t}</span>
            {q.badge && <span style={{ flex: "none", fontSize: 12, fontWeight: 700, color: "#0071c5", background: "#e7f1fb", padding: "3px 10px", borderRadius: 6 }}>{q.badge}</span>}
          </div>
        ))}
      </div>

      <div style={{ fontSize: 15, fontWeight: 800, color: "#070707", marginBottom: 14 }}>Skill highlight</div>
      <SkillHighlight name="Non-standard agreements knowledge" filled={1} color="#e05a44" missing text="We couldn't find any information for non-standard agreements." />
      <SkillHighlight name="Database management and SQL" filled={4} color="#1a9e6a" text="Project role in database management and skills in relational database management and NoSQL database indicate practical experience with database management (inferred from 'database management system (DBMS)')." />
      <SkillHighlight name="Translate tasks into business agreements" filled={5} color="#1a9e6a" text="Recent hands-on experience: partnered with engineering/ops to refine roadmap and prioritize features; defined vision, roadmap, KPIs; led GTM aligning product/marketing/merchant partnerships (roadmap indicates product tasks, alignment indicates agreement)." />
      <SkillHighlight name="APIs and AI/ML technologies familiarity" filled={5} color="#1a9e6a" text="Recent hands-on experience developing domain-specific prompts for LLMs and improving AI understanding, plus co-designing AI-powered resume-job matching, demonstrates AI/ML technologies expertise; 'api testing' indicates APIs familiarity." />
    </div>
  );
}

// ---- Assessment panel (Assessment stage — no interview yet, no insight) ----
function AssessmentPanel({ cand }) {
  const [stage, setStage] = useState("none"); // none | collecting | scheduled
  const [drawer, setDrawer] = useState(false);
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      {stage === "none" ? (
        /* Scenario 1 — meeting yet to be set up */
        <div style={{ border: "1px solid #e6e6e8", borderRadius: 14, padding: "34px 24px", background: "#fafbfc", textAlign: "center" }}>
          <span style={{ width: 48, height: 48, borderRadius: 12, background: "#eaf2fb", display: "inline-flex", alignItems: "center", justifyContent: "center", marginBottom: 14 }}>
            <Icon name="calendar-plus" size={24} color="#0071c5" />
          </span>
          <div style={{ fontSize: 16, fontWeight: 800, color: "#070707", marginBottom: 5 }}>No interview scheduled</div>
          <div style={{ fontSize: 13.5, color: "#737478", lineHeight: 1.55, maxWidth: 420, margin: "0 auto 18px" }}>
            Set up an interview to move this candidate forward. EZ Agent will collect availability, book the meeting, join, and generate insights automatically.
          </div>
          <Button variant="neutral" size="md" onClick={() => setStage("collecting")}>
            <Icon name="calendar-plus" size={15} style={{ marginRight: 6, verticalAlign: "middle" }} />Schedule meeting
          </Button>
        </div>
      ) : stage === "collecting" ? (
        /* Scenario 2 — EZ Agent collecting availability */
        <div style={{ border: "1px solid #e6e6e8", borderRadius: 14, padding: 20, background: "#fff" }}>
          <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 12, marginBottom: 16 }}>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 9, fontSize: 16, fontWeight: 800, color: "#070707" }}>
              <EzMark size={18} /> Collecting availability
            </span>
            <span style={{ flex: "none", fontSize: 12.5, fontWeight: 700, color: "#0071c5", background: "#e7f1fb", padding: "4px 12px", borderRadius: 99 }}>In progress</span>
          </div>

          <div style={{ display: "flex", gap: 12, background: "#fff", border: "1px solid #e6e6e8", borderRadius: 10, padding: "14px 16px", marginTop: 4, marginBottom: 16 }}>
            <span style={{ width: 40, height: 40, borderRadius: 10, background: "#eaf2fb", display: "inline-flex", alignItems: "center", justifyContent: "center", flex: "none" }}>
              <Icon name="video" size={20} color="#0071c5" />
            </span>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 15, fontWeight: 800, color: "#070707" }}>EZ Agent is collecting availability for Further round interview</div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "6px 20px", fontSize: 13, fontWeight: 600, color: "#3c4043", marginTop: 6 }}>
                <span><Icon name="video" size={14} color="#0071c5" style={{ marginRight: 6, verticalAlign: "middle" }} />Video</span>
                <span><Icon name="clock" size={14} color="#0071c5" style={{ marginRight: 6, verticalAlign: "middle" }} />15-mins</span>
                <span><Icon name="calendar" size={14} color="#0071c5" style={{ marginRight: 6, verticalAlign: "middle" }} />Jul 8 – Sep 30, 2026</span>
              </div>
            </div>
          </div>

          <div style={{ marginBottom: 4 }}>
            <div style={{ fontSize: 12.5, fontWeight: 700, color: "#737478", textTransform: "uppercase", letterSpacing: 0.4, marginBottom: 10 }}>Candidate</div>
            <AvailRow name={cand.name} avatar={cand.avatar} />
          </div>

          <div style={{ margin: "18px 0 4px" }}>
            <div style={{ fontSize: 12.5, fontWeight: 700, color: "#737478", textTransform: "uppercase", letterSpacing: 0.4, marginBottom: 10 }}>Interviewers (3)</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <AvailRow name="Amy Sherman" initials="AS" />
              <AvailRow name="Marcus Lee" initials="ML" />
              <AvailRow name="Priya Nair" initials="PN" done />
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 20, marginTop: 18 }}>
            <a href="#" onClick={(e) => { e.preventDefault(); setDrawer(true); }} style={{ fontSize: 14, fontWeight: 600 }}>View scheduling details</a>
          </div>
        </div>
      ) : (
        /* Scenario 3 — meeting scheduled, waiting to happen */
        <div style={{ border: "1px solid #e6e6e8", borderRadius: 14, padding: 20, background: "#fff" }}>
          <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 12, marginBottom: 18 }}>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 9, fontSize: 16, fontWeight: 800, color: "#070707" }}>
              <Icon name="calendar-check" size={18} color="#0071c5" /> Interview scheduled
            </span>
            <span style={{ flex: "none", fontSize: 12.5, fontWeight: 700, color: "#1a7f4b", background: "#e3f6ec", padding: "4px 12px", borderRadius: 99 }}>Upcoming</span>
          </div>

          <div style={{ display: "flex", gap: 14, alignItems: "center", marginBottom: 20 }}>
            <div style={{ flex: "none", width: 52, textAlign: "center", border: "1px solid #e6e6e8", borderRadius: 10, overflow: "hidden" }}>
              <div style={{ fontSize: 10.5, fontWeight: 700, color: "#fff", background: "#0071c5", textTransform: "uppercase", letterSpacing: 0.5, padding: "2px 0" }}>Jul</div>
              <div style={{ fontSize: 22, fontWeight: 800, color: "#070707", lineHeight: 1.4 }}>14</div>
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 15, fontWeight: 800, color: "#070707" }}>Further round interview</div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "4px 16px", fontSize: 13, color: "#3c4043", marginTop: 5 }}>
                <span><Icon name="clock" size={13} color="#939499" style={{ marginRight: 5, verticalAlign: "middle" }} />2:00 – 2:15 PM PST</span>
                <span><Icon name="video" size={13} color="#939499" style={{ marginRight: 5, verticalAlign: "middle" }} />Google Meet</span>
              </div>
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
            <Button variant="primary" size="md">View meeting details</Button>
            <a href="#" onClick={(e) => { e.preventDefault(); setStage("none"); }} style={{ fontSize: 14, fontWeight: 600 }}>Reschedule</a>
          </div>
        </div>
      )}
      {drawer && <AvailabilityDrawer cand={cand} onClose={() => setDrawer(false)} />}

      {stage === "collecting" && (
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8, marginTop: 4, padding: "8px 12px", border: "1px dashed #d7d7d9", borderRadius: 8, background: "#faf7ef" }}>
          <span style={{ fontSize: 11, fontWeight: 700, color: "#8a5c00", background: "#ffe9b3", padding: "2px 7px", borderRadius: 4, letterSpacing: 0.3 }}>NOT A PART OF THE UX</span>
          <span style={{ fontSize: 12.5, color: "#737478" }}>Prototype control —</span>
          <a href="#" onClick={(e) => { e.preventDefault(); setStage("scheduled"); }} style={{ fontSize: 12.5, fontWeight: 600 }}>jump to meeting-scheduled state</a>
        </div>
      )}
    </div>
  );
}

function AvailRow({ name, avatar, initials, done }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 11 }}>
      {avatar ? <Avatar src={avatar} size={30} />
        : <span style={{ width: 30, height: 30, borderRadius: 99, background: "#0071c5", color: "#fff", fontSize: 12, fontWeight: 700, display: "inline-flex", alignItems: "center", justifyContent: "center", flex: "none" }}>{initials}</span>}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 14, fontWeight: 600, color: "#070707" }}>{name}</div>
      </div>
      {done
        ? <span style={{ flex: "none", fontSize: 12, fontWeight: 700, color: "#1a7f4b", background: "#e3f6ec", padding: "3px 10px", borderRadius: 6 }}>Availability shared</span>
        : <span style={{ flex: "none", fontSize: 12, fontWeight: 700, color: "#8a5c00", background: "#fff4dc", padding: "3px 10px", borderRadius: 6 }}>Availability pending</span>}
    </div>
  );
}

// ---- Availability scheduling drawer (p1) ----
function AvailabilityDrawer({ cand, onClose }) {
  const [tab, setTab] = useState("Overview");
  useEffect(() => { if (window.lucide) window.lucide.createIcons(); });
  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 70, background: "rgba(7,7,7,.32)", animation: "nvOverlayIn 160ms ease-out", display: "flex", justifyContent: "flex-end" }} onClick={onClose}>
      <div className="nv-scroll" onClick={(e) => e.stopPropagation()} style={{
        width: "min(760px, 92vw)", height: "100vh", background: "#fff", overflow: "auto",
        boxShadow: "-24px 0 80px rgba(7,7,7,.30)", animation: "nvDrawerIn 240ms cubic-bezier(.22,.61,.36,1)",
      }}>
        {/* header */}
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", padding: "22px 26px 0" }}>
          <div>
            <div style={{ fontSize: 20, fontWeight: 500, color: "#070707", letterSpacing: "-0.2px" }}>Interviewee: <b style={{ fontWeight: 800 }}>{cand.name}</b></div>
            <div style={{ fontSize: 13.5, color: "#737478", marginTop: 3 }}>[AI Screening] · {cand.title}</div>
          </div>
          <IconBtn icon="x" title="Close" onClick={onClose} />
        </div>

        {/* tabs */}
        <div style={{ display: "flex", gap: 24, padding: "16px 26px 0", borderBottom: "1px solid #e6e6e8", margin: "12px 0 0" }}>
          {["Overview", "Availability matching"].map((t) => {
            const active = tab === t;
            return (
              <button key={t} onClick={() => setTab(t)} style={{
                border: "none", background: "transparent", cursor: "pointer", fontFamily: "inherit",
                padding: "0 0 12px", fontSize: 14.5, fontWeight: active ? 700 : 600,
                color: active ? "#0071c5" : "#737478", borderBottom: `2.5px solid ${active ? "#0071c5" : "transparent"}`,
              }}>{t}</button>
            );
          })}
        </div>

        <div style={{ padding: "20px 26px 40px" }}>
          {tab === "Overview" ? (
            <>
              {/* agent banner */}
              <div style={{ display: "flex", alignItems: "center", gap: 12, background: "linear-gradient(90deg,#eaf3ff 0%,#f4f9ff 100%)", border: "1px solid #d4e6fb", borderRadius: 12, padding: "14px 16px", marginBottom: 22 }}>
                <EzMark size={20} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 14, fontWeight: 800, color: "#070707" }}>EZ Agent is collecting availability for Further round interview</div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "4px 16px", fontSize: 12.5, color: "#3c4043", marginTop: 5 }}>
                    <span><Icon name="video" size={13} color="#939499" style={{ marginRight: 5, verticalAlign: "middle" }} />Video</span>
                    <span><Icon name="clock" size={13} color="#939499" style={{ marginRight: 5, verticalAlign: "middle" }} />15-mins</span>
                    <span><Icon name="calendar" size={13} color="#939499" style={{ marginRight: 5, verticalAlign: "middle" }} />Jul 8 – Sep 30, 2026</span>
                  </div>
                </div>
                <div style={{ flex: "none", display: "flex" }}>
                  <button style={{ height: 36, padding: "0 14px", border: "1px solid #0071c5", borderRight: "none", borderRadius: "8px 0 0 8px", background: "#fff", color: "#0071c5", fontFamily: "inherit", fontSize: 13.5, fontWeight: 600, cursor: "pointer" }}>Pause AI scheduler</button>
                  <button style={{ height: 36, width: 34, border: "1px solid #0071c5", borderRadius: "0 8px 8px 0", background: "#fff", cursor: "pointer", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
                    <Icon name="chevron-down" size={16} color="#0071c5" />
                  </button>
                </div>
              </div>

              <div style={{ display: "inline-flex", alignItems: "center", gap: 8, fontSize: 14.5, fontWeight: 800, color: "#070707", marginBottom: 14 }}>
                <Icon name="users" size={16} color="#3c4043" /> 4 guests
              </div>

              <div style={{ fontSize: 12.5, color: "#737478", margin: "6px 0 8px" }}>Candidate</div>
              <AvailGuest name={cand.name} avatar={cand.avatar} />

              <div style={{ fontSize: 12.5, color: "#737478", margin: "18px 0 8px" }}>Interviewers (3)</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                <AvailGuest name="Amy Sherman" initials="AS" />
                <AvailGuest name="Marcus Lee" initials="ML" />
                <AvailGuest name="Priya Nair" initials="PN" done />
              </div>
            </>
          ) : (
            <div style={{ padding: "70px 0", textAlign: "center", color: "#939499" }}>
              <Icon name="calendar-search" size={28} color="#c7c9cd" />
              <div style={{ marginTop: 10, fontSize: 14 }}>No overlapping availability yet.</div>
              <div style={{ fontSize: 13, marginTop: 3 }}>Matched time slots will appear here once guests respond.</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function AvailGuest({ name, avatar, initials, done }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 12, border: "1px solid #e6e6e8", borderRadius: 10, padding: "12px 14px" }}>
      {avatar ? <Avatar src={avatar} size={34} />
        : <span style={{ width: 34, height: 34, borderRadius: 99, background: "#0071c5", color: "#fff", fontSize: 13, fontWeight: 700, display: "inline-flex", alignItems: "center", justifyContent: "center", flex: "none" }}>{initials}</span>}
      <span style={{ flex: 1, fontSize: 14, fontWeight: 600, color: "#070707" }}>{name}</span>
      {done
        ? <span style={{ flex: "none", fontSize: 12.5, fontWeight: 700, color: "#1a7f4b", background: "#e3f6ec", padding: "4px 12px", borderRadius: 7 }}>Availability shared</span>
        : <span style={{ flex: "none", fontSize: 12.5, fontWeight: 700, color: "#8a5c00", background: "#fff4dc", padding: "4px 12px", borderRadius: 7 }}>Availability pending</span>}
      <IconBtn icon="message-square" title="Message" />
    </div>
  );
}

function AssessMeta({ icon, label, value }) {
  return (
    <div>
      <div style={{ display: "inline-flex", alignItems: "center", gap: 7, fontSize: 12.5, color: "#737478", marginBottom: 4 }}>
        <Icon name={icon} size={14} color="#939499" /> {label}
      </div>
      <div style={{ fontSize: 14, fontWeight: 600, color: "#070707" }}>{value}</div>
    </div>
  );
}

function InsightSelect({ val, setVal }) {
  const [open, setOpen] = useState(false);
  const opts = INSIGHT_OPTS;
  return (
    <div style={{ position: "relative" }}>
      <button onClick={() => setOpen((o) => !o)} style={{
        display: "inline-flex", alignItems: "center", gap: 8, border: "none", background: "transparent",
        cursor: "pointer", fontFamily: "inherit", padding: 0,
      }}>
        <span style={{ fontSize: 18, fontWeight: 800, color: "#070707", letterSpacing: "-0.2px" }}><span style={{ fontWeight: 500 }}>Insight:</span> {val}</span>
        <Icon name={open ? "chevron-up" : "chevron-down"} size={18} color="#3c4043" />
      </button>
      {open && (
        <div className="nv-fade-up" style={{
          position: "absolute", top: 32, left: 0, minWidth: 300, background: "#fff", border: "1px solid #e6e6e8",
          borderRadius: 10, boxShadow: "0 14px 44px rgba(7,7,7,.16)", zIndex: 40, padding: 8,
        }}>
          {opts.map((o) => (
            <div key={o} onClick={() => { setVal(o); setOpen(false); }} style={{
              padding: "11px 14px", borderRadius: 8, cursor: "pointer", fontSize: 14.5, fontWeight: 500,
              color: "#070707", background: val === o ? "#f2f3f5" : "transparent",
            }} onMouseEnter={(e) => (e.currentTarget.style.background = "#f4f7fb")}
              onMouseLeave={(e) => (e.currentTarget.style.background = val === o ? "#f2f3f5" : "transparent")}>{o}</div>
          ))}
        </div>
      )}
    </div>
  );
}

function PillTag({ tone, children }) {
  const t = TAG_TONES[tone];
  return (
    <span style={{
      border: `1px solid ${t.dot}55`, background: t.bg, color: t.fg, borderRadius: 999,
      padding: "6px 14px", fontSize: 13.5, fontWeight: 600, whiteSpace: "nowrap",
    }}>{children}</span>
  );
}

function TopicItem({ t, defaultOpen }) {
  const [open, setOpen] = useState(!!defaultOpen);
  const sig = { strong: { label: "Strong", c: "#1a7f4b", bg: "#e3f6ec" }, mixed: { label: "Mixed", c: "#8a5c00", bg: "#fff4dc" }, gap: { label: "Gap", c: "#c0392b", bg: "#fbe9e7" } }[t.signal];
  return (
    <div style={{ border: "1px solid #e6e6e8", borderRadius: 12, overflow: "hidden", background: "#fff" }}>
      <button onClick={() => setOpen((o) => !o)} style={{
        width: "100%", display: "flex", gap: 12, alignItems: "center", padding: "16px 18px",
        border: "none", background: "transparent", cursor: "pointer", fontFamily: "inherit", textAlign: "left",
      }}>
        <Icon name={open ? "chevron-down" : "chevron-right"} size={18} color="#737478" />
        <span style={{ fontSize: 14.5, fontWeight: 800, color: "#070707", lineHeight: 1.4, flex: 1 }}>{t.theme}</span>
        <span style={{ flex: "none", fontSize: 11, fontWeight: 700, color: sig.c, background: sig.bg, padding: "3px 10px", borderRadius: 99 }}>{sig.label}</span>
      </button>
      {open && (
        <div className="nv-fade-up" style={{ padding: "0 18px 18px 48px", fontSize: 14, color: "#3c4043", lineHeight: 1.6 }}>
          {t.detail}
        </div>
      )}
    </div>
  );
}

const TOPICS = [
  {
    theme: "Book of business & quota attainment",
    signal: "strong",
    detail: "Managed a portfolio of 480+ mid-market accounts totaling $1.8M ARR with a 93%+ gross renewal rate. Consistently attained 105–112% of quarterly retention and expansion targets, though typical client ACV ($18K–$45K) sits below the enterprise range this role targets.",
  },
  {
    theme: "Customer lifecycle & renewals",
    signal: "mixed",
    detail: "Owns the full lifecycle from kickoff to renewal — structured onboarding, quarterly business reviews, and usage-based health scoring to flag at-risk accounts ~90 days ahead of renewal. Reduced churn ~20% through proactive engagement, though examples leaned mid-market rather than enterprise-scale.",
  },
  {
    theme: "Strategic & at-risk account management",
    signal: "gap",
    detail: "Cited one turnaround — declining adoption on a $220K account, re-aligned the executive sponsor on ROI and built a 60-day adoption plan resulting in full renewal plus 30% upsell. Otherwise answers stayed general rather than outcome-driven at strategic scale.",
  },
  {
    theme: "Tooling & process",
    signal: "gap",
    detail: "Relied primarily on Salesforce dashboards for day-to-day prioritization. Limited exposure to Gong and Jira, which are part of this team's workflow.",
  },
];

function ProfileDrawer({ cand, onClose, onAdvance, onReject, scorecardBanner = false, initialTab = "Profile", onReviewScorecard, hideAtsSource = false, tabs: tabsProp }) {
  const CommunicationSignals = window.CommunicationSignals;
  const [tab, setTab] = useState(initialTab);
  const [scOpen, setScOpen] = useState(false);
  const [bannerShown, setBannerShown] = useState(scorecardBanner);
  const [insight, setInsight] = useState("Interview");
  const isReview = insight === "Application review";
  const isAssessment = insight === "Assessment";
  const tabs = tabsProp || ["Profile", "Files (1)", "Engagement (7)", "Forms", "Application history", "Scorecard"];
  const railIcons = ["layout-panel-left", "git-compare-arrows", "copy", "tag", "clock"];
  useEffect(() => { if (window.lucide) window.lucide.createIcons(); });

  return (
    <>
    <div style={{ position: "fixed", inset: 0, zIndex: 60, background: "rgba(7,7,7,.32)", animation: "nvOverlayIn 160ms ease-out", display: "flex", justifyContent: "flex-end", alignItems: "stretch" }}>
      <div className="nv-scroll" style={{
        width: "min(1520px, 94vw)", height: "100vh", background: "#f7f8fa", borderRadius: 0, overflow: "hidden",
        boxShadow: "-24px 0 80px rgba(7,7,7,.30)", display: "flex", flexDirection: "column",
        animation: "nvDrawerIn 240ms cubic-bezier(.22,.61,.36,1)",
      }}>
        {/* top bar */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "14px 20px", background: "#f7f8fa", flex: "none", borderBottom: "1px solid #eef0f2" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <button style={{ display: "inline-flex", alignItems: "center", gap: 4, border: "none", background: "transparent", cursor: "pointer", fontFamily: "inherit", fontSize: 14, fontWeight: 600, color: "#737478" }}>
              <Icon name="chevron-left" size={16} /> Prev
            </button>
            <button style={{ display: "inline-flex", alignItems: "center", gap: 4, border: "none", background: "transparent", cursor: "pointer", fontFamily: "inherit", fontSize: 14, fontWeight: 600, color: "#070707" }}>
              Next <Icon name="chevron-right" size={16} />
            </button>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <IconBtn icon="circle-help" title="Help" />
            <IconBtn icon="x" title="Close" onClick={onClose} />
          </div>
        </div>

        {/* body: two columns + rail */}
        <div className="nv-scroll" style={{ flex: 1, overflow: "auto", display: "flex", gap: 18, padding: "18px 18px 28px" }}>
          {/* LEFT — meeting insights */}
          <div style={{ flex: "1 1 0", minWidth: 0, display: "flex", flexDirection: "column", gap: 16 }}>
            {/* identity card */}
            <div style={{ background: "#fff", border: "1px solid #e6e6e8", borderRadius: 12, padding: 20 }}>
              <div style={{ display: "flex", gap: 14 }}>
                <Avatar src={cand.avatar} size={56} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 19, fontWeight: 800, color: "#070707", letterSpacing: "-0.2px" }}>{cand.name}</div>
                  <div style={{ fontSize: 13.5, color: "#3c4043", marginTop: 3 }}>
                    {cand.title} <span style={{ color: "#737478" }}>@ {cand.company}</span>
                  </div>
                </div>
                <IconBtn icon="share-2" title="Share" />
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px 24px", margin: "16px 0 18px" }}>
                <Meta icon="map-pin">{cand.loc}</Meta>
                <Meta icon="mail" link>{cand.id}-demo@example.com</Meta>
                <Meta icon="phone">(683) 546-9299</Meta>
                <Meta icon="link"><Social name="linkedin" size={16} /></Meta>
                <Meta icon="globe">hireEZ</Meta>
              </div>

              <div style={{ display: "flex", gap: 10 }}>
                <Button variant="primary" size="md" style={{ minWidth: 116 }} onClick={() => onAdvance(cand)}>Advance</Button>
                <Button variant="primary" size="md" style={{ minWidth: 116 }} onClick={() => onReject(cand)}>Reject</Button>
                <Button variant="neutral" size="md" style={{ width: 44, padding: 0 }}><Icon name="more-horizontal" size={18} /></Button>
              </div>
            </div>

            {/* insight header */}
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <InsightSelect val={insight} setVal={setInsight} />
            </div>

            {/* ask anything */}
            {!isAssessment && <div style={{
              display: "flex", alignItems: "center", gap: 10, background: "#f4f6f8", border: "1px solid #e6e6e8",
              borderRadius: 12, padding: "10px 12px 10px 14px",
            }}>
              <EzMark size={18} />
              <input placeholder="Ask anything about this call" style={{ flex: 1, border: "none", outline: "none", background: "transparent", fontSize: 14, color: "#070707" }} />
              <button style={{ width: 30, height: 30, borderRadius: 99, border: "none", cursor: "pointer", background: "#dfe9f5", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
                <Icon name="arrow-up" size={16} color="#0071c5" />
              </button>
            </div>}

            {/* tab */}
            {!isReview && !isAssessment && <div style={{ borderBottom: "1px solid #e6e6e8" }}>
              <span style={{ display: "inline-block", fontSize: 14.5, fontWeight: 700, color: "#0071c5", padding: "0 2px 10px", borderBottom: "2.5px solid #0071c5" }}>Meeting summary</span>
            </div>}

            {isAssessment ? <AssessmentPanel cand={cand} /> : isReview ? <MatchAnalysis /> : <>
            {/* conversation analysis card */}
            <div style={{
              border: "1px solid #0071c5", borderRadius: 14, padding: 20,
              background: "#ffffff",
            }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
                <span style={{ display: "inline-flex", alignItems: "center", gap: 9, fontSize: 16, fontWeight: 800, color: "#070707" }}>
                  <EzMark size={18} /> Conversation analysis
                </span>
                <span style={{ display: "inline-flex", alignItems: "center", gap: 7, fontSize: 14, fontWeight: 600, color: "#0071c5", cursor: "pointer" }}>
                  <Icon name="play-circle" size={17} /> Transcript &amp; Audio <span style={{ color: "#737478", fontWeight: 500 }}>20:51</span>
                </span>
              </div>

              <div style={{ background: "#e3f6ec", borderRadius: 10, padding: "12px 16px", marginBottom: 18 }}>
                <div style={{ fontSize: 14.5, fontWeight: 800, color: "#1a7f4b", marginBottom: 3 }}>High alignment</div>
                <div style={{ fontSize: 13.5, color: "#1a7f4b", lineHeight: 1.5 }}>Strong fit on 4 of 4 core competencies — recommend progressing to the final round.</div>
              </div>

              <div style={{ display: "inline-flex", alignItems: "center", gap: 8, fontSize: 14.5, fontWeight: 800, color: "#1a7f4b", marginBottom: 10 }}>
                <Icon name="circle-check" size={16} color="#1a9e6a" /> Strengths
              </div>
              <div style={{ marginBottom: 18 }}>
                {[
                  <>Managed portfolios from <b>480 to 3,600 accounts</b> effectively.</>,
                  <>Implemented checks to monitor and improve <b>customer health</b>.</>,
                  <>Strategically addressed churn risks before <b>renewal deadlines</b>.</>,
                  <>Effectively utilized <b>Salesforce dashboards</b> to manage day-to-day priorities.</>,
                  <>Guided clients through onboarding, <b>adoption</b>, and expansion effectively.</>,
                ].map((c, i) => (
                  <div key={i} style={{ display: "flex", gap: 10, marginBottom: 8 }}>
                    <span style={{ width: 5, height: 5, borderRadius: 99, background: "#9aa0a6", marginTop: 8, flex: "none" }} />
                    <span style={{ fontSize: 14, color: "#3c4043", lineHeight: 1.55 }}>{c}</span>
                  </div>
                ))}
              </div>

              <div style={{ display: "inline-flex", alignItems: "center", gap: 8, fontSize: 14.5, fontWeight: 800, color: "#c0392b", marginBottom: 10 }}>
                <Icon name="circle-x" size={16} color="#c0392b" /> Weakness
              </div>
              <div>
                {[
                  <>Lacked <b>specifics</b> when articulating the company's value proposition.</>,
                  <>Limited exposure to tools like <b>Gong and Jira</b>.</>,
                  <>Experienced with lower <b>ACVs</b> compared to the enterprise range.</>,
                  <>Alexis demonstrated a professional demeanor and good engagement, but lacked tailored preparation. Her stated desire for deeper customer relationships aligns with the role, yet her explanation of hireEZ's value proposition was vague. She showed average clarity, with structured answers but limited insight into the enterprise challenges.</>,
                ].map((c, i) => (
                  <div key={i} style={{ display: "flex", gap: 10, marginBottom: 8 }}>
                    <span style={{ width: 5, height: 5, borderRadius: 99, background: "#9aa0a6", marginTop: 8, flex: "none" }} />
                    <span style={{ fontSize: 14, color: "#3c4043", lineHeight: 1.55 }}>{c}</span>
                  </div>
                ))}
              </div>

              <div style={{ borderTop: "1px solid #d8e6f5", marginTop: 18, paddingTop: 16 }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: 8, fontSize: 14.5, fontWeight: 700, color: "#8a5c00" }}>
                    <Icon name="flag" size={16} color="#cb8601" /> Need further review
                  </span>
                  <a href="#" onClick={(e) => e.preventDefault()} style={{ fontSize: 14, fontWeight: 600 }}>Add knowledge for EZ Agent</a>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 12, fontSize: 14, fontWeight: 700, color: "#070707" }}>
                  <Icon name="chevron-right" size={16} color="#737478" /> Candidate's questions not answered by EZ Agent
                </div>
              </div>
            </div>

            {/* communication signals */}
            {CommunicationSignals && <CommunicationSignals interactive />}

            {/* topics covered */}
            <div>
              <div style={{ fontSize: 15.5, fontWeight: 800, color: "#070707", margin: "6px 0 2px" }}>Topics covered</div>
              <div style={{ fontSize: 13, color: "#737478", margin: "0 0 12px", lineHeight: 1.5 }}>Grouped by theme — synthesized across the conversation, independent of how each question was phrased.</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {TOPICS.map((t, i) => <TopicItem key={i} t={t} defaultOpen={false} />)}
              </div>
            </div>
            </>}
          </div>

          {/* RIGHT — profile detail */}
          <div style={{ flex: "1 1 0", minWidth: 0, background: "#fff", border: "1px solid #e6e6e8", borderRadius: 12, display: "flex", flexDirection: "column", overflow: "hidden", alignSelf: "flex-start", maxHeight: "100%" }}>
            <div style={{ display: "flex", gap: 22, padding: "0 22px", borderBottom: "1px solid #e6e6e8", flex: "none" }}>
              {tabs.map((t) => {
                const active = tab === t;
                return (
                  <button key={t} onClick={() => setTab(t)} style={{
                    border: "none", background: "transparent", cursor: "pointer", fontFamily: "inherit",
                    padding: "16px 0", fontSize: 14.5, fontWeight: active ? 700 : 600,
                    color: active ? "#0071c5" : "#737478", borderBottom: `2.5px solid ${active ? "#0071c5" : "transparent"}`,
                  }}>{t}</button>
                );
              })}
            </div>

            <div className="nv-scroll" style={{ flex: 1, overflow: "auto", padding: tab.startsWith("Files") ? 0 : "20px 24px 28px" }}>
              {tab === "Profile" ? <ProfileBody cand={cand} />
                : tab.startsWith("Files") ? <FilesTab cand={cand} />
                : (
                <div style={{ padding: "80px 0", textAlign: "center", color: "#939499", fontSize: 14 }}>
                  <Icon name="folder-open" size={28} color="#c7c9cd" /><div style={{ marginTop: 10 }}>{tab} content</div>
                </div>
              )}
            </div>
          </div>

          {/* icon rail */}
          <div style={{ flex: "none", display: "flex", flexDirection: "column", gap: 6, paddingTop: 4 }}>
            {railIcons.map((ic, i) => <IconBtn key={ic} icon={ic} size={34} active={i === 0} title={ic} />)}
          </div>
        </div>
      </div>
    </div>
    {scOpen && <ScorecardDrawer cand={cand} hideAtsSource={hideAtsSource} onClose={() => setScOpen(false)} onSubmit={() => { setScOpen(false); setBannerShown(false); onReviewScorecard && onReviewScorecard(); }} />}
    </>
  );
}

function Meta({ icon, children, link }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 9, fontSize: 13.5, color: link ? "#0071c5" : "#3c4043", minWidth: 0 }}>
      <Icon name={icon} size={16} color="#939499" />
      <span style={{ minWidth: 0, wordBreak: "break-word" }}>{children}</span>
    </div>
  );
}

function Group({ icon, color, label, right, children }) {
  return (
    <div style={{ marginBottom: 16 }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}>
        <span style={{ display: "inline-flex", alignItems: "center", gap: 7, fontSize: 14.5, fontWeight: 700, color }}>
          <Icon name={icon} size={16} color={color} /> {label}
        </span>
        {right}
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 9 }}>{children}</div>
    </div>
  );
}

function ProfileBody({ cand }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
      <div style={{ display: "flex", gap: 10, background: "#eaf4ff", border: "1px solid #cfe3f7", borderRadius: 10, padding: "12px 14px" }}>
        <Icon name="info" size={17} color="#0071c5" style={{ marginTop: 1 }} />
        <span style={{ fontSize: 13.5, color: "#3c4043", lineHeight: 1.5 }}>You are looking at consolidated information. Information will not be auto-enriched from professional websites.</span>
      </div>

      <Collapse title="Highlights" defaultOpen>
        <div style={{ fontSize: 14, color: "#3c4043", marginBottom: 8 }}>Temperature</div>
        <div style={{ fontSize: 14, fontWeight: 700, color: "#cb8601", marginBottom: 7 }}>Warm</div>
        <div style={{ display: "flex", gap: 4 }}>
          {[0, 1, 2, 3].map((i) => <span key={i} style={{ width: 26, height: 5, borderRadius: 3, background: i < 2 ? "#f0a500" : "#e6e6e8" }} />)}
        </div>
      </Collapse>

      <Collapse title="Summary" defaultOpen>
        <p style={{ margin: 0, fontSize: 14, color: "#3c4043", lineHeight: 1.65 }}>
          Account leader with 7+ years of customer-facing experience and 5+ years managing high-volume mid-market SaaS portfolios. Proven ability to protect and grow recurring revenue by driving product adoption, mitigating churn risk, and leading strategic value conversations with executive stakeholders. Currently manage 480+ accounts totaling $1.8M ARR while maintaining strong customer health, renewal readiness, and expansion visibility through data-driven lifecycle management.
        </p>
      </Collapse>

      <Collapse title="Custom fields" defaultOpen>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {["Desired Salary (USD)", "Notice Period", "Location", "Food Safety Certified"].map((f) => (
            <div key={f}>
              <div style={{ fontSize: 13.5, fontWeight: 600, color: "#3c4043", marginBottom: 4 }}>{f}</div>
              <div style={{ fontSize: 14, color: "#939499" }}>-</div>
            </div>
          ))}
        </div>
      </Collapse>

      <Collapse title="Experience (3)" defaultOpen right={<a href="#" onClick={(e) => e.preventDefault()} style={{ fontSize: 13.5, fontWeight: 600, display: "inline-flex", alignItems: "center", gap: 5 }}><Icon name="plus-circle" size={15} /> Add</a>}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16, marginBottom: 18 }}>
          <Stat big="1 year 3 months" small={`Related in ${cand.title}`} />
          <Stat big="2 years 4 months" small="Average employment length" />
          <Stat big="N/A" small="Longest employment gap" />
        </div>
        <div style={{ display: "flex", gap: 12, paddingTop: 16, borderTop: "1px solid #eef0f2" }}>
          <span style={{ width: 36, height: 36, borderRadius: 8, background: "#fff4dc", display: "inline-flex", alignItems: "center", justifyContent: "center", flex: "none" }}>
            <Icon name="briefcase" size={18} color="#cb8601" />
          </span>
          <div>
            <div style={{ fontSize: 14, fontWeight: 700, color: "#070707" }}>{cand.title} <span style={{ color: "#737478", fontWeight: 500 }}>@ {cand.company}</span></div>
            <div style={{ display: "flex", gap: 14, fontSize: 12.5, color: "#737478", margin: "4px 0 8px" }}>
              <span><Icon name="calendar" size={13} color="#939499" style={{ marginRight: 4, verticalAlign: "middle" }} />Mar 2025 - present (1 year 3 months)</span>
              <span><Icon name="map-pin" size={13} color="#939499" style={{ marginRight: 4, verticalAlign: "middle" }} />Frisco, TX</span>
            </div>
            <div style={{ fontSize: 13.5, color: "#3c4043", lineHeight: 1.6 }}>
              Manage a portfolio of 480+ mid-market accounts totaling $154K MRR / $1.8M ARR while supporting a 93%+ gross renewal rate.<br />
              Reduce churn risk across portfolio by ~20% through proactive, usage-based engagement and health monitoring.
            </div>
          </div>
        </div>
      </Collapse>
    </div>
  );
}

function Stat({ big, small }) {
  return (
    <div>
      <div style={{ fontSize: 16, fontWeight: 800, color: "#070707" }}>{big}</div>
      <div style={{ fontSize: 12.5, color: "#737478", marginTop: 3, lineHeight: 1.4 }}>{small}</div>
    </div>
  );
}

function Collapse({ title, children, defaultOpen, right }) {
  const [open, setOpen] = useState(!!defaultOpen);
  return (
    <div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: open ? 14 : 0 }}>
        <button onClick={() => setOpen((o) => !o)} style={{ display: "inline-flex", alignItems: "center", gap: 8, border: "none", background: "transparent", cursor: "pointer", fontFamily: "inherit", padding: 0 }}>
          <Icon name={open ? "chevron-down" : "chevron-right"} size={18} color="#3c4043" />
          <span style={{ fontSize: 16, fontWeight: 800, color: "#070707" }}>{title}</span>
        </button>
        {right}
      </div>
      {open && <div style={{ paddingLeft: 26 }}>{children}</div>}
    </div>
  );
}

function FilesTab({ cand }) {
  const resumeName = `${cand.name.replace(/\s+/g, "_")}_resume.pdf`;
  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
      {/* file toolbar */}
      <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "14px 22px", borderBottom: "1px solid #eef0f2", flex: "none" }}>
        <a href="#" onClick={(e) => e.preventDefault()} style={{ display: "inline-flex", alignItems: "center", gap: 5, fontSize: 14, fontWeight: 600 }}>
          <Icon name="chevron-left" size={16} /> All files
        </a>
        <span style={{ display: "inline-flex", alignItems: "center", gap: 6, fontSize: 14, fontWeight: 700, color: "#070707" }}>
          {resumeName} <Icon name="chevron-down" size={15} color="#737478" />
        </span>
        <div style={{ flex: 1 }} />
        <IconBtn icon="download" title="Download" />
      </div>
      {/* rendered resume */}
      <div className="nv-scroll" style={{ flex: 1, overflow: "auto", padding: 24, background: "#eceef1" }}>
        <div style={{ maxWidth: 720, margin: "0 auto", background: "#fff", border: "1px solid #e0e2e6", boxShadow: "0 4px 16px rgba(7,7,7,.08)", padding: "44px 48px", position: "relative" }}>
          <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", pointerEvents: "none", opacity: 0.05 }}>
            <span style={{ fontSize: 90, fontWeight: 800, color: "#0071c5", transform: "rotate(-18deg)" }}>hireEZ</span>
          </div>
          <img src="../assets/hireez-wordmark.png" alt="hireEZ" style={{ height: 24, marginBottom: 28 }} />
          <h2 style={{ margin: 0, fontSize: 26, fontWeight: 800, color: "#070707" }}>{cand.name}</h2>
          <div style={{ fontSize: 15, fontWeight: 700, color: "#0071c5", marginTop: 4 }}>{cand.title}</div>
          <div style={{ fontSize: 13, color: "#737478", marginTop: 4 }}>{cand.loc} · alexis-demo@example.com · (683) 546-9299</div>
          <ResumeSection title="Summary">
            Account leader with 7+ years protecting and growing recurring revenue across mid-market SaaS portfolios. Manages 480+ accounts totaling $1.8M ARR with a 93%+ gross renewal rate.
          </ResumeSection>
          <ResumeSection title="Experience">
            <ResumeJob role="Customer Success Manager - Key Accounts" co="AppFolio, Inc." range="Mar 2025 – Present" bullets={[
              "Manage a portfolio of 480+ mid-market accounts totaling $154K MRR / $1.8M ARR while supporting a 93%+ gross renewal rate.",
              "Reduce churn risk across portfolio by ~20% through proactive, usage-based engagement and health monitoring.",
              "Partner with executive stakeholders to drive expansion and multi-year renewals.",
            ]} />
            <ResumeJob role="Senior Account Manager" co="LaborEdge" range="Jun 2021 – Feb 2025" bullets={[
              "Owned a book of 120 strategic accounts; consistently attained 105–112% of retention and expansion targets.",
              "Built quarterly business review cadence adopted across the CS org.",
            ]} />
            <ResumeJob role="Account Executive" co="Upstart" range="Aug 2018 – May 2021" bullets={[
              "Closed new-business across mid-market lending partners; top quota attainment two years running.",
            ]} />
          </ResumeSection>
          <ResumeSection title="Skills">
            Account management · Renewals & expansion · Salesforce · Executive engagement · Forecasting · Customer lifecycle
          </ResumeSection>
        </div>
      </div>
    </div>
  );
}

function ResumeSection({ title, children }) {
  return (
    <div style={{ marginTop: 26, position: "relative" }}>
      <div style={{ fontSize: 13, fontWeight: 800, color: "#070707", textTransform: "uppercase", letterSpacing: 0.6, borderBottom: "2px solid #070707", paddingBottom: 5, marginBottom: 12 }}>{title}</div>
      <div style={{ fontSize: 13.5, color: "#3c4043", lineHeight: 1.6 }}>{children}</div>
    </div>
  );
}

function ResumeJob({ role, co, range, bullets }) {
  return (
    <div style={{ marginBottom: 16 }}>
      <div style={{ display: "flex", justifyContent: "space-between", gap: 12 }}>
        <span style={{ fontSize: 14, fontWeight: 700, color: "#070707" }}>{role} <span style={{ color: "#0071c5" }}>· {co}</span></span>
        <span style={{ fontSize: 12.5, color: "#737478", whiteSpace: "nowrap" }}>{range}</span>
      </div>
      <ul style={{ margin: "6px 0 0", paddingLeft: 18 }}>
        {bullets.map((b, i) => <li key={i} style={{ marginBottom: 4 }}>{b}</li>)}
      </ul>
    </div>
  );
}

Object.assign(window, { ProfileDrawer });
