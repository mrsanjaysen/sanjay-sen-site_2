// CrmPipeline.jsx — "CRM Platform user": interviewees pipeline, no funnel,
// ATS-integrated candidate table (Candidates · ATS stage · Meeting information · View in ATS).

/* ---------- left filter rail ---------- */
function CrmFilterSection({ title, children, defaultOpen = true }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div style={{ marginBottom: 18 }}>
      <button onClick={() => setOpen((o) => !o)} style={{
        display: "flex", alignItems: "center", gap: 8, width: "100%", border: "none", background: "transparent",
        cursor: "pointer", fontFamily: "inherit", padding: 0, marginBottom: open ? 11 : 0,
      }}>
        <Icon name="chevron-down" size={16} color="#3c4043" style={{ transform: open ? "none" : "rotate(-90deg)", transition: "transform 140ms ease" }} />
        <span style={{ fontSize: 14, fontWeight: 700, color: "#070707" }}>{title}</span>
      </button>
      {open && <div style={{ paddingLeft: 24 }}>{children}</div>}
    </div>
  );
}

function CrmFilterCheck({ label }) {
  const [on, setOn] = useState(false);
  return (
    <label style={{ display: "flex", alignItems: "center", gap: 9, padding: "5.5px 0", cursor: "pointer" }}>
      <Checkbox checked={on} onChange={setOn} />
      <span style={{ fontSize: 13.5, color: "#3c4043", whiteSpace: "nowrap" }}>{label}</span>
    </label>
  );
}

function CrmFilterRail() {
  return (
    <div style={{ width: 248, flex: "none", padding: "16px 16px 40px 28px", background: "#f7f8fa" }}>
      <div style={{ fontSize: 11, fontWeight: 700, color: "#939499", letterSpacing: 0.6, marginBottom: 16 }}>ALL FILTERS</div>
      <CrmFilterSection title="Interview stage">
        {["1st round", "2nd round", "3rd round", "Offered", "Hired", "Rejected"].map((l) => <CrmFilterCheck key={l} label={l} />)}
      </CrmFilterSection>
      <CrmFilterSection title="Source">
        <button style={{
          display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%",
          border: "none", borderBottom: "1px solid #d7d7d9", background: "transparent", cursor: "pointer",
          fontFamily: "inherit", padding: "6px 2px", color: "#737478", fontSize: 13.5, fontWeight: 500,
        }}>
          Select <Icon name="chevron-down" size={16} color="#737478" />
        </button>
      </CrmFilterSection>
      <CrmFilterSection title="Time in current stage">
        {["Less than 7 days", "7-14 days", "More than 14 days"].map((l) => <CrmFilterCheck key={l} label={l} />)}
      </CrmFilterSection>
    </div>
  );
}

/* ---------- meeting-information cell ---------- */
function CrmLink({ children, caret, onClick }) {
  return (
    <span onClick={onClick} style={{ display: "inline-flex", alignItems: "center", gap: 5, color: "#0071c5", fontWeight: 600, fontSize: 13.5, cursor: "pointer", whiteSpace: "nowrap" }}>
      {children}{caret ? <Icon name="chevron-down" size={14} /> : null}
    </span>
  );
}

function CrmNotes() {
  return (
    <div style={{ display: "inline-flex", alignItems: "center", gap: 6, color: "#737478", marginTop: 6 }}>
      <Icon name="clipboard-list" size={15} color="#737478" /><span style={{ fontSize: 13 }}>(0)</span>
    </div>
  );
}

function CrmMeeting({ m, onInvite, onInterviewKit, onViewDetails, onSubmitScorecard, scored }) {
  if (m === "scheduled") {
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
        <span style={{ display: "inline-flex", alignItems: "center", gap: 8, fontSize: 14, color: "#070707" }}>
          <Icon name="video" size={16} color="#3c4043" /> {"\u2039Meeting name\u203A"}
        </span>
        <span style={{ fontSize: 14, color: "#070707" }}>Fri, Mar 11, 3:00 – 3:30pm (CST)</span>
        <span style={{ fontSize: 13, color: "#737478" }}>Scheduled by EZ Agent</span>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 6 }}>
          <CrmLink caret>View meeting</CrmLink>
          <span style={{ color: "#d7d7d9" }}>|</span>
          <CrmLink onClick={onInterviewKit}>Interview kit <Icon name="external-link" size={14} /></CrmLink>
        </div>
        <CrmNotes />
      </div>
    );
  }
  if (m === "conflict") {
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 3 }}>
        <span style={{ display: "inline-flex", alignItems: "center", gap: 7, fontSize: 14, fontWeight: 600, color: "#e85741" }}>
          <Icon name="triangle-alert" size={16} color="#e85741" /> Conflicting schedules.
        </span>
        <span style={{ fontSize: 13.5, color: "#737478" }}>Coordinate manually to avoid delay</span>
        <div style={{ marginTop: 6 }}><CrmLink caret>Select time manually</CrmLink></div>
        <CrmNotes />
      </div>
    );
  }
  if (m === "not_sent") {
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 3 }}>
        <span style={{ fontSize: 14, color: "#070707" }}>Meeting invite has not been sent</span>
        <a href="#" onClick={(e) => { e.preventDefault(); onInvite && onInvite(); }} style={{ marginTop: 4 }}><CrmLink>Invite to interview</CrmLink></a>
        <CrmNotes />
      </div>
    );
  }
  if (m === "collecting") {
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <EzWorking size={16} />
          <span className="ez-shimmer" style={{ fontSize: 14, whiteSpace: "nowrap" }}>EZ Agent is collecting availability</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 4 }}>
          <CrmLink>View details</CrmLink>
          <span style={{ display: "inline-flex", alignItems: "center", gap: 6, color: "#737478" }}>
            <Icon name="clipboard-list" size={15} color="#737478" /><span style={{ fontSize: 13 }}>(0)</span>
          </span>
        </div>
      </div>
    );
  }
  if (m === "completed") {
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
        <span style={{ display: "inline-flex", alignItems: "center", gap: 8, fontSize: 14, color: "#070707" }}>
          <Icon name="video" size={16} color="#3c4043" /> {"\u2039Meeting name\u203A"}
        </span>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <Tag tone="success">High alignment</Tag>
          <span style={{ width: 26, height: 24, borderRadius: 5, background: "#fff4dc", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
            <Icon name="flag" size={14} color="#cb8601" />
          </span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 2 }}>
          <EzMark size={16} />
          <span style={{ fontSize: 14, color: "#070707" }}>EZ Agent conversation completed</span>
        </div>
        <span style={{ fontSize: 13, color: "#737478" }}>Mon, Apr 6, 3:05 - 3:26 PM (EDT)</span>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 8 }}>
          <CrmLink onClick={onViewDetails}>View details</CrmLink>
        </div>
      </div>
    );
  }
  // link_sent
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
      <span style={{ fontSize: 14, color: "#070707" }}>Scheduling link sent on Mar 12.</span>
      <span style={{ fontSize: 14, color: "#070707" }}>Candidate hasn't scheduled yet.</span>
      <div style={{ marginTop: 6 }}><CrmLink caret>Follow up</CrmLink></div>
      <CrmNotes />
    </div>
  );
}

const CRM_ROWS = [
  { name: "Alexis Steed", role: "General Manager", company: "@InterContinental", avatar: "01", m: "scheduled" },
  { name: "Chris Quarentino", role: "General Manager", company: "@Conrad Hotels & Resorts", avatar: "03", m: "not_sent" },
  { name: "Dianna Willis", role: "General Manager", company: "@Waldof Astoria", avatar: "05", m: "link_sent" },
  { name: "Emily Chen", role: "General Manager", company: "@JW Marriott", avatar: "04", m: "link_sent" },
];

const CRM_ROWS_POST = CRM_ROWS.map((r) => r.name === "Alexis Steed" ? { ...r, m: "completed" } : r);

const CRM_GRID = "minmax(260px,1.5fr) minmax(170px,0.85fr) minmax(300px,1.5fr) 150px";

function ViewInAtsBtn({ onClick }) {
  const [hover, setHover] = useState(false);
  return (
    <button onClick={onClick} onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)} style={{
      display: "inline-flex", alignItems: "center", gap: 8, border: "1.5px solid #0071c5",
      background: hover ? "#f5faff" : "#fff", color: "#0071c5", cursor: "pointer", fontFamily: "inherit",
      fontSize: 14, fontWeight: 600, padding: "0 16px", height: 40, borderRadius: 8, whiteSpace: "nowrap",
      transition: "background 120ms ease",
    }}>
      View in ATS <Icon name="external-link" size={15} />
    </button>
  );
}

function CrmRow({ r, onInvite, onInterviewKit, onViewDetails, onSubmitScorecard, scored, onViewInAts }) {
  return (
    <div style={{
      display: "grid", gridTemplateColumns: CRM_GRID, alignItems: "start", columnGap: 20,
      padding: "22px 24px", borderTop: "1px solid #eef0f2",
    }}>
      <div style={{ display: "flex", gap: 13, minWidth: 0 }}>
        <Avatar src={`../assets/avatars/${r.avatar}.jpg`} size={44} />
        <div style={{ minWidth: 0 }}>
          <div style={{ fontSize: 15, fontWeight: 700, color: "#0071c5", lineHeight: 1.25 }}>{r.name}</div>
          <div style={{ fontSize: 14, color: "#070707", marginTop: 3 }}>{r.role}</div>
          <div style={{ fontSize: 14, color: "#737478" }}>{r.company}</div>
        </div>
      </div>
      <div>
        <div style={{ fontSize: 14, color: "#070707" }}>Interview</div>
        <div style={{ fontSize: 14, color: "#737478", marginTop: 3 }}>Hiring manager interview</div>
      </div>
      <div style={{ minWidth: 0 }}><CrmMeeting m={r.m} onInvite={onInvite} onInterviewKit={onInterviewKit} onViewDetails={onViewDetails} onSubmitScorecard={onSubmitScorecard} scored={scored} /></div>
      <div style={{ display: "flex", justifyContent: "flex-end" }}><ViewInAtsBtn onClick={onViewInAts} /></div>
    </div>
  );
}

/* ---------- step 5: view applicant in the ATS (external) ---------- */
function AtsRating({ score }) {
  return (
    <span style={{ display: "inline-flex", gap: 3 }}>
      {[1, 2, 3, 4, 5].map((n) => (
        <span key={n} style={{ width: 9, height: 9, borderRadius: 99, background: n <= score ? "#1a7f4b" : "#d7dbe0" }} />
      ))}
    </span>
  );
}

function AtsField({ label, value }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", gap: 16, fontSize: 13, padding: "9px 0", borderBottom: "1px solid #eef0f2" }}>
      <span style={{ color: "#6b7280" }}>{label}</span>
      <span style={{ color: "#1f2430", fontWeight: 600, textAlign: "right" }}>{value}</span>
    </div>
  );
}

function AtsApplicantPage({ synced, scorecardOpen }) {
  const scores = [
    ["Customer lifecycle management", 5],
    ["Stakeholder & executive engagement", 4],
    ["Forecasting & renewals", 4],
    ["Strategic account planning", 5],
  ];
  const nav = ["Requisitions", "Candidates", "Interviews", "Reports"];
  const atabs = ["Details", "Documents", "Offer"];
  return (
    <div className="nv-scroll" style={{ flex: 1, overflow: "auto", background: "#f3f4f6", fontFamily: "system-ui, -apple-system, sans-serif" }}>
      {/* ATS app bar */}
      <div style={{ height: 54, background: "#fff", borderBottom: "1px solid #e2e4e8", display: "flex", alignItems: "center", gap: 14, padding: "0 24px", flex: "none" }}>
        <span style={{ fontSize: 18, fontWeight: 800, color: "#c74634", letterSpacing: "0.5px" }}>ORACLE</span>
        <span style={{ fontSize: 14, color: "#5b616b", fontWeight: 600 }}>Recruiting Cloud</span>
        <div style={{ display: "flex", gap: 4, marginLeft: 24 }}>
          {nav.map((n) => (
            <span key={n} style={{ fontSize: 13.5, fontWeight: n === "Candidates" ? 700 : 500, color: n === "Candidates" ? "#c74634" : "#5b616b", padding: "6px 10px", borderBottom: n === "Candidates" ? "2px solid #c74634" : "2px solid transparent" }}>{n}</span>
          ))}
        </div>
        <div style={{ flex: 1 }} />
        <span style={{ width: 32, height: 32, borderRadius: 99, background: "#eceef1", display: "inline-flex", alignItems: "center", justifyContent: "center", color: "#5b616b", fontWeight: 700, fontSize: 13 }}>MB</span>
      </div>

      <div style={{ padding: "14px 24px 6px", fontSize: 12.5, color: "#6b7280" }}>Candidates &rsaquo; Alexis Steed</div>

      {/* candidate header */}
      <div style={{ margin: "6px 24px 0", background: "#fff", border: "1px solid #e2e4e8", borderRadius: 8, padding: 20, display: "flex", alignItems: "center", gap: 16 }}>
        <Avatar src="../assets/avatars/01.jpg" size={60} />
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 21, fontWeight: 800, color: "#1f2430" }}>Alexis Steed</div>
          <div style={{ fontSize: 14, color: "#5b616b", marginTop: 2 }}>General Manager · Ritz-Carlton</div>
          <div style={{ display: "flex", gap: 8, marginTop: 10 }}>
            <span style={{ fontSize: 12, fontWeight: 700, color: "#5b616b", background: "#eef0f2", borderRadius: 5, padding: "3px 9px" }}>REQ-4471</span>
            <span style={{ fontSize: 12, fontWeight: 700, color: "#0b6bcb", background: "#e6f0fb", borderRadius: 5, padding: "3px 9px" }}>Phase: Interview</span>
            <span style={{ fontSize: 12, fontWeight: 700, color: "#1a7f4b", background: "#e3f6ec", borderRadius: 5, padding: "3px 9px" }}>Active</span>
          </div>
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          <button style={atsBtn(false)}>Reject</button>
          <button style={atsBtn(true)}>Move to next phase</button>
        </div>
      </div>

      {scorecardOpen && <AtsScorecardCard />}

      {/* body */}
      <div style={{ margin: "16px 24px 40px", display: "grid", gridTemplateColumns: "1fr 320px", gap: 16 }}>
        <div style={{ background: "#fff", border: "1px solid #e2e4e8", borderRadius: 8, overflow: "hidden" }}>
          <div style={{ display: "flex", gap: 2, borderBottom: "1px solid #e2e4e8", padding: "0 12px" }}>
            {atabs.map((t) => {
              const on = t === "Details";
              return <span key={t} style={{ fontSize: 13.5, fontWeight: on ? 700 : 600, color: on ? "#1f2430" : "#6b7280", padding: "14px 12px", borderBottom: on ? "2.5px solid #c74634" : "2.5px solid transparent" }}>{t}</span>;
            })}
          </div>
          <div style={{ padding: 22 }}>
            <h3 style={{ margin: "0 0 6px", fontSize: 17, fontWeight: 800, color: "#1f2430" }}>Profile</h3>
            <div style={{ fontSize: 13.5, color: "#3c4854", lineHeight: 1.65, marginBottom: 22 }}>
              Seasoned luxury-hospitality leader with 14+ years running five-star property operations. Currently General Manager at The Ritz-Carlton, Chicago, overseeing 430 rooms, 380 staff and a $52M annual operating budget. Track record of lifting guest-satisfaction scores and protecting margin through demand-based revenue strategy.
            </div>

            <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.06em", textTransform: "uppercase", color: "#9aa1ab", marginBottom: 12 }}>Experience</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 0, marginBottom: 24 }}>
              {[
                ["General Manager", "The Ritz-Carlton, Chicago", "2019 — Present", "Full P&L ownership; raised RevPAR 18% and guest-satisfaction index to 94."],
                ["Director of Operations", "Four Seasons, Boston", "2014 — 2019", "Led rooms, F&B and spa divisions across a 286-key flagship property."],
                ["Front Office Manager", "W Hotels, New York", "2010 — 2014", "Built the VIP-services program and a 40-person front-office team."],
              ].map(([role, org, dates, note]) => (
                <div key={org} style={{ display: "flex", gap: 14, padding: "12px 0", borderBottom: "1px solid #eef0f2" }}>
                  <span style={{ width: 8, height: 8, borderRadius: 99, background: "#c74634", marginTop: 6, flex: "none" }} />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", gap: 12 }}>
                      <span style={{ fontSize: 13.5, fontWeight: 700, color: "#1f2430" }}>{role}</span>
                      <span style={{ fontSize: 12.5, color: "#6b7280", whiteSpace: "nowrap" }}>{dates}</span>
                    </div>
                    <div style={{ fontSize: 13, color: "#5b616b", margin: "1px 0 4px" }}>{org}</div>
                    <div style={{ fontSize: 12.5, color: "#6b7280", lineHeight: 1.55 }}>{note}</div>
                  </div>
                </div>
              ))}
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 22, marginBottom: 8 }}>
              <div>
                <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.06em", textTransform: "uppercase", color: "#9aa1ab", marginBottom: 10 }}>Education</div>
                <div style={{ fontSize: 13.5, fontWeight: 700, color: "#1f2430" }}>B.S. Hospitality Management</div>
                <div style={{ fontSize: 13, color: "#5b616b" }}>Cornell University · 2010</div>
              </div>
              <div>
                <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.06em", textTransform: "uppercase", color: "#9aa1ab", marginBottom: 10 }}>Skills</div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                  {["Luxury operations", "P&L management", "Revenue strategy", "Guest experience", "Team leadership"].map((s) => (
                    <span key={s} style={{ fontSize: 12, fontWeight: 600, color: "#3c4854", background: "#eef0f2", borderRadius: 6, padding: "4px 9px" }}>{s}</span>
                  ))}
                </div>
              </div>
            </div>

            {synced && (
              <div style={{ marginTop: 24, paddingTop: 22, borderTop: "1px solid #eef0f2" }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
                  <h3 style={{ margin: 0, fontSize: 15, fontWeight: 800, color: "#1f2430" }}>Interview feedback</h3>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: 6, fontSize: 12, fontWeight: 700, color: "#2768b3", background: "#e6f0fb", borderRadius: 99, padding: "4px 11px" }}>
                    <EzMark size={14} /> Synced from hireEZ
                  </span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 14px", background: "#f0fbf5", border: "1px solid #c7ecd6", borderRadius: 8, marginBottom: 16 }}>
                  <span style={{ fontSize: 13, fontWeight: 800, color: "#1a7f4b" }}>HIGH ALIGNMENT</span>
                  <span style={{ fontSize: 12.5, color: "#3c4854" }}>EZ Agent conversation completed · Apr 6</span>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
                  {scores.map(([label, sc]) => (
                    <div key={label} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 0", borderBottom: "1px solid #eef0f2" }}>
                      <span style={{ fontSize: 13, color: "#1f2430" }}>{label}</span>
                      <AtsRating score={sc} />
                    </div>
                  ))}
                </div>
                <div style={{ marginTop: 16, fontSize: 13, color: "#3c4854", lineHeight: 1.6 }}>
                  <b style={{ color: "#1f2430" }}>Recommendation:</b> Strong fit for the General Manager role. Demonstrated depth in luxury property operations and executive stakeholder management. Recommend advancing to final round.
                </div>
              </div>
            )}
          </div>
        </div>

        {/* sidebar */}
        <div style={{ background: "#fff", border: "1px solid #e2e4e8", borderRadius: 8, padding: "16px 18px", alignSelf: "start" }}>
          <div style={{ fontSize: 14, fontWeight: 800, color: "#1f2430", marginBottom: 8 }}>Candidate details</div>
          <AtsField label="Email" value="alexis.steed@email.com" />
          <AtsField label="Phone" value="(312) 555-0147" />
          <AtsField label="Location" value="Chicago, IL" />
          <AtsField label="Source" value="hireEZ" />
          <AtsField label="Applied" value="Mar 2, 2026" />
          <AtsField label="Recruiter" value="Marriott Bonvoy TA" />
        </div>
      </div>
    </div>
  );
}
function atsBtn(primary) {
  return {
    border: primary ? "none" : "1px solid #c9ccd2", cursor: "pointer", fontFamily: "inherit",
    background: primary ? "#c74634" : "#fff", color: primary ? "#fff" : "#3c4854",
    fontSize: 13.5, fontWeight: 700, padding: "0 16px", height: 38, borderRadius: 6, whiteSpace: "nowrap",
  };
}

/* ---------- hireEZ Chrome extension (side panel on the ATS) ---------- */
function EzBadge({ size = 26, radius }) {
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", justifyContent: "center",
      width: Math.round(size * 1.34), height: size, borderRadius: radius != null ? radius : Math.round(size * 0.3),
      background: "#ffc021", color: "#122a4d", fontWeight: 800, fontStyle: "italic",
      fontSize: Math.round(size * 0.5), letterSpacing: "0.01em", fontFamily: "system-ui, sans-serif", flex: "none",
    }}>EZ</span>
  );
}

const EXT_COMPETENCIES = [
  { name: "Customer lifecycle management", match: "Best match", score: 5, note: "Owns onboarding → adoption → renewal end-to-end; usage-based health monitoring cut churn ~20%." },
  { name: "Stakeholder & executive engagement", match: "Good match", score: 4, note: "Strong rapport, references executive relationships; value-prop framing for senior stakeholders worth probing further." },
  { name: "Forecasting & renewals", match: "Good match", score: 4, note: "Reliable renewal forecasting; 93%+ gross renewal rate across a 480+ account book." },
  { name: "Strategic account planning", match: "Best match", score: 5, note: "Structured operating cadence and a clear, segment-specific expansion playbook." },
];

function ExtMatchTag({ match }) {
  const best = match === "Best match";
  return (
    <span style={{
      fontSize: 11, fontWeight: 700, padding: "2px 8px", borderRadius: 99, whiteSpace: "nowrap",
      color: best ? "#1a7f4b" : "#2768b3", background: best ? "#e3f6ec" : "#e6f0fb",
    }}>{match}</span>
  );
}

function ExtSocial({ name }) {
  return (
    <span style={{ width: 22, height: 22, borderRadius: 6, background: "#eef0f5", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
      <Icon name={name} size={13} color="#3c4854" />
    </span>
  );
}

const EXT_QA = [
  {
    q: "How do you run property operations at scale?",
    status: "High alignment",
    answer: "Oversees a 430-room Ritz-Carlton with 380 staff and a $52M operating budget. Runs a daily operating cadence across rooms, F&B and spa, and lifted the guest-satisfaction index to 94.",
    transcript: [
      ["Operational scope", "0:42", "\u201CI run a 430-key property with 380 team members across rooms, food & beverage, spa and events, reporting into the regional VP.\u201D"],
      ["P&L ownership", "1:15", "\u201CI own the full $52M operating budget \u2014 labor, procurement and capex \u2014 and we beat margin targets two years running.\u201D"],
    ],
  },
  {
    q: "Walk us through how you drive revenue growth.",
    status: "High alignment",
    answer: "Raised RevPAR 18% through demand-based pricing and a refreshed suite-upsell program, while protecting rate integrity through shoulder seasons.",
    transcript: [
      ["Revenue strategy", "0:31", "\u201CWe moved to demand-based pricing and rebuilt the upsell path at check-in, which lifted RevPAR 18%.\u201D"],
      ["Margin discipline", "0:58", "\u201CI protect rate integrity in shoulder season rather than discounting to fill rooms.\u201D"],
    ],
  },
  {
    q: "How do you develop and lead your team?",
    status: "Pending answer",
    answer: "Coaches department heads on structured performance goals and promoted two managers internally last year. Long-range succession planning still to be probed in the final round.",
    transcript: [
      ["Team development", "1:02", "\u201CI set transaction-level goals with each department head and reward top performers \u2014 two were promoted within a year.\u201D"],
    ],
  },
];

function ExtPlayBtn() {
  return (
    <span style={{ width: 24, height: 24, borderRadius: 99, border: "1px solid #d3d7dd", display: "inline-flex", alignItems: "center", justifyContent: "center", flex: "none" }}>
      <Icon name="play" size={11} color="#5b616b" />
    </span>
  );
}

function ExtStatus({ status }) {
  const pending = /pending/i.test(status);
  return (
    <span style={{
      fontSize: 11, fontWeight: 700, padding: "4px 10px", borderRadius: 99, whiteSpace: "nowrap", flex: "none",
      color: pending ? "#b8860b" : "#1a7f4b", background: pending ? "#fdf3d7" : "#e3f6ec",
    }}>{status}</span>
  );
}

function ExtQuestionCard({ q, defaultOpen }) {
  const [open, setOpen] = useState(!!defaultOpen);
  const [tOpen, setTOpen] = useState(true);
  return (
    <div style={{ border: "1px solid #e6e6e8", borderRadius: 12, padding: 14, background: "#fff" }}>
      <button onClick={() => setOpen((o) => !o)} style={{ width: "100%", display: "flex", alignItems: "flex-start", gap: 10, border: "none", background: "transparent", cursor: "pointer", fontFamily: "inherit", padding: 0, textAlign: "left" }}>
        <Icon name="chevron-down" size={16} color="#5b616b" style={{ marginTop: 2, flex: "none", transform: open ? "none" : "rotate(-90deg)", transition: "transform 140ms ease" }} />
        <span style={{ flex: 1, fontSize: 13.5, fontWeight: 700, color: "#1f2430", lineHeight: 1.35 }}>{q.q}</span>
        <ExtStatus status={q.status} />
      </button>
      {open && (
        <div style={{ marginTop: 12 }}>
          <div style={{ fontSize: 12.5, color: "#3c4854", lineHeight: 1.6, marginBottom: 14 }}>{q.answer}</div>
          <button onClick={() => setTOpen((o) => !o)} style={{ display: "inline-flex", alignItems: "center", gap: 7, border: "none", background: "transparent", cursor: "pointer", fontFamily: "inherit", padding: 0, marginBottom: tOpen ? 10 : 0 }}>
            <Icon name="chevron-down" size={14} color="#1f2430" style={{ transform: tOpen ? "none" : "rotate(-90deg)", transition: "transform 140ms ease" }} />
            <span style={{ fontSize: 13, fontWeight: 700, color: "#1f2430" }}>Transcript</span>
          </button>
          {tOpen && (
            <div style={{ background: "#f6f7f9", borderRadius: 10, padding: "2px 14px" }}>
              {q.transcript.map((t, i) => (
                <div key={i} style={{ padding: "12px 0", borderBottom: i < q.transcript.length - 1 ? "1px solid #e7eaed" : "none" }}>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, marginBottom: 6 }}>
                    <span style={{ fontSize: 12.5, fontWeight: 700, color: "#1f2430" }}>{t[0]}</span>
                    <span style={{ display: "inline-flex", alignItems: "center", gap: 8, flex: "none" }}>
                      <span style={{ fontSize: 11.5, color: "#6b7280" }}>{t[1]}</span><ExtPlayBtn />
                    </span>
                  </div>
                  <div style={{ fontSize: 12, color: "#5b616b", lineHeight: 1.55 }}>{t[2]}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function ExtAnaHead({ icon, color, label }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 7, margin: "16px 0 10px" }}>
      <Icon name={icon} size={16} color={color} />
      <span style={{ fontSize: 13.5, fontWeight: 700, color }}>{label}</span>
    </div>
  );
}
function ExtLi({ children, sub }) {
  return (
    <div style={{ display: "flex", gap: 9, paddingLeft: sub ? 18 : 0, marginBottom: 7 }}>
      <span style={{ width: 4, height: 4, borderRadius: 99, background: "#9aa1ab", marginTop: 7, flex: "none" }} />
      <span style={{ fontSize: 12.5, color: "#3c4854", lineHeight: 1.5 }}>{children}</span>
    </div>
  );
}
function ExtAnalysis() {
  return (
    <div style={{ border: "1px solid #d9e6f5", borderRadius: 12, padding: 16, background: "linear-gradient(180deg,#f1f8ff 0%,#ffffff 40%)", marginBottom: 18 }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
        <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
          <EzMark size={16} /><span style={{ fontSize: 14, fontWeight: 800, color: "#1f2430" }}>Screen analysis</span>
        </span>
        <button style={{ display: "inline-flex", alignItems: "center", gap: 6, border: "none", background: "transparent", cursor: "pointer", fontFamily: "inherit", padding: 0 }}>
          <Icon name="circle-play" size={15} color="#0071c5" />
          <span style={{ fontSize: 12.5, fontWeight: 600, color: "#0071c5" }}>Play recording</span>
          <span style={{ fontSize: 12, color: "#9aa1ab" }}>14:38</span>
        </button>
      </div>

      <ExtAnaHead icon="circle-check" color="#1a9e6a" label="Strengths" />
      <ExtLi>14+ years running <b>five-star property operations</b></ExtLi>
      <ExtLi>Proven <b>revenue growth</b> — RevPAR up 18% via demand pricing</ExtLi>
      <ExtLi>Strong <b>executive stakeholder</b> management</ExtLi>
      <ExtLi>Builds and promotes <b>high-performing teams</b></ExtLi>
      <ExtLi>Rigorous <b>P&amp;L and margin</b> discipline</ExtLi>

      <ExtAnaHead icon="circle-x" color="#c0392b" label="Weakness" />
      <ExtLi>Limited exposure to <b>branded-residence</b> operations</ExtLi>
      <ExtLi>No hands-on use of <b>Opera Cloud</b> revenue analytics</ExtLi>
      <ExtLi>Vague examples for <b>turnaround scenarios</b></ExtLi>
      <ExtLi><b>Succession planning</b> answers stayed high-level</ExtLi>

      <ExtAnaHead icon="flag" color="#cb8601" label="Need further review" />
      <div style={{ display: "flex", gap: 9, marginBottom: 4 }}>
        <span style={{ width: 4, height: 4, borderRadius: 99, background: "#9aa1ab", marginTop: 7, flex: "none" }} />
        <div style={{ fontSize: 12.5, color: "#1f2430", lineHeight: 1.5 }}>
          <span style={{ fontWeight: 700 }}>Candidate's questions not answered by EZ Agent</span>
          <button style={{ border: "none", background: "transparent", cursor: "pointer", fontFamily: "inherit", color: "#0071c5", fontSize: 12, fontWeight: 600, padding: "0 0 0 8px" }}>Add knowledge for EZ Agent</button>
        </div>
      </div>
      <ExtLi sub>"Is relocation support included with this role?"</ExtLi>
      <ExtLi sub>"When will the final-round decision be made?"</ExtLi>
      <div style={{ display: "flex", gap: 9, margin: "6px 0 4px" }}>
        <span style={{ width: 4, height: 4, borderRadius: 99, background: "#9aa1ab", marginTop: 7, flex: "none" }} />
        <div style={{ fontSize: 12.5, color: "#1f2430", lineHeight: 1.5 }}><b>Two questions not covered</b> during the screening</div>
      </div>
      <ExtLi sub>Approach to labor &amp; union relations</ExtLi>
      <ExtLi sub>Branded-residence P&amp;L experience</ExtLi>
    </div>
  );
}

const ATS_RESPONSES = [
  ...EXT_COMPETENCIES.map((c) => ({ q: c.name, rating: c.match, text: c.note })),
  { q: "Overall recommendation", rating: "Strong yes", text: "Strong fit for the General Manager role — depth in luxury property operations and executive stakeholder management. Recommend advancing to the final round." },
];

function ExtCopyBtn({ text }) {
  const [done, setDone] = useState(false);
  return (
    <button title="Copy to clipboard" onClick={() => { try { navigator.clipboard && navigator.clipboard.writeText(text).catch(() => {}); } catch (e) {} setDone(true); setTimeout(() => setDone(false), 1500); }}
      style={{ width: 28, height: 28, border: "1px solid #e2e4e8", background: done ? "#e3f6ec" : "#fff", borderRadius: 7, cursor: "pointer", display: "inline-flex", alignItems: "center", justifyContent: "center", flex: "none" }}>
      {done ? (
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#1a7f4b" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5" /></svg>
      ) : (
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#5b616b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" /><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" /></svg>
      )}
    </button>
  );
}

function AtsScorecardCard() {
  const RATINGS = ["Not a match", "Partial", "Good match", "Best match"];
  return (
    <div style={{ margin: "16px 24px 0", background: "#fff", border: "1px solid #e2e4e8", borderRadius: 8, padding: 22 }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 6 }}>
        <h3 style={{ margin: 0, fontSize: 17, fontWeight: 800, color: "#1f2430" }}>Interview scorecard</h3>
        <span style={{ fontSize: 12, fontWeight: 700, color: "#b8860b", background: "#fdf3d7", borderRadius: 99, padding: "4px 11px" }}>Awaiting input</span>
      </div>
      <div style={{ fontSize: 13, color: "#6b7280", marginBottom: 18 }}>Rate each competency and paste the evaluation. Use the hireEZ panel on the right to copy EZ Agent's suggested responses.</div>
      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        {ATS_RESPONSES.map((r, i) => (
          <div key={i}>
            <div style={{ fontSize: 13.5, fontWeight: 700, color: "#1f2430", marginBottom: 8 }}>{r.q}</div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 8 }}>
              {RATINGS.map((rt) => <span key={rt} style={{ fontSize: 12.5, fontWeight: 600, color: "#5b616b", border: "1px solid #d3d7dd", borderRadius: 99, padding: "5px 12px" }}>{rt}</span>)}
            </div>
            <div style={{ width: "100%", minHeight: 58, border: "1px solid #d3d7dd", borderRadius: 8, padding: "10px 12px", fontSize: 13, color: "#aeb4bd" }}>Paste evaluation…</div>
          </div>
        ))}
      </div>
      <button style={{ marginTop: 18, border: "none", background: "#c74634", color: "#fff", fontSize: 13.5, fontWeight: 700, padding: "0 16px", height: 38, borderRadius: 6, cursor: "pointer", fontFamily: "inherit" }}>Submit scorecard</button>
    </div>
  );
}

function HireezExtension({ onClose, onSync, synced, onOpenAtsScorecard }) {
  const [view, setView] = useState("eval"); // "eval" | "generate" | "scorecard"
  const [gen, setGen] = useState("idle"); // "idle" | "loading" | "done"
  const startGenerate = () => {
    onOpenAtsScorecard && onOpenAtsScorecard();
    setView("generate"); setGen("loading");
    setTimeout(() => setGen("done"), 3000);
  };
  useEffect(() => { if (window.lucide) window.lucide.createIcons(); });

  const Header = (
    <div style={{ flex: "none", display: "flex", alignItems: "center", gap: 10, padding: "12px 14px", background: "#eef1fb", borderBottom: "1px solid #dde2f2" }}>
      <Icon name="house" size={17} color="#3c4854" />
      <div style={{ display: "flex", flexDirection: "column", lineHeight: 1.1 }}>
        <span style={{ fontSize: 13, fontWeight: 800, color: "#1f2430" }}>hireEZ</span>
      </div>
      <div style={{ flex: 1 }} />
      <EzBadge size={22} />
      <button onClick={onClose} title="Minimize" style={{ width: 28, height: 28, border: "none", background: "transparent", cursor: "pointer", borderRadius: 7, display: "inline-flex", alignItems: "center", justifyContent: "center", color: "#5b616b" }}
        onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(0,0,0,.06)")} onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}>
        <Icon name="minus" size={18} color="#5b616b" />
      </button>
    </div>
  );

  const CandHead = (
    <div style={{ flex: "none", padding: "16px 16px 14px", background: "#f6f7fb", borderBottom: "1px solid #e7eaf2" }}>
      <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
        <Avatar src="../assets/avatars/01.jpg" size={48} />
        <div style={{ minWidth: 0 }}>
          <div style={{ fontSize: 16, fontWeight: 800, color: "#1f2430" }}>Alexis Steed</div>
          <div style={{ fontSize: 12.5, color: "#5b616b" }}>General Manager · Ritz-Carlton</div>
        </div>
      </div>
      <div style={{ display: "flex", gap: 6, marginTop: 12 }}>
      <ExtSocial name="mail" /><ExtSocial name="phone" /><ExtSocial name="globe" /><ExtSocial name="link" />
        <span style={{ fontSize: 12, color: "#6b7280", alignSelf: "center", marginLeft: 2 }}>+1</span>
      </div>
    </div>
  );

  return (
    <div style={{
      width: 376, maxWidth: "42%", flex: "none", alignSelf: "stretch",
      background: "#fff", borderLeft: "1px solid #dfe3ea", boxShadow: "-14px 0 44px rgba(7,7,7,.16)",
      display: "flex", flexDirection: "column",
    }}>
      {Header}
      {CandHead}

      <div className="nv-scroll" style={{ flex: 1, minHeight: 0, overflow: "auto", padding: 16 }}>
        {view === "eval" ? (
          <>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
              <EzMark size={16} />
              <span style={{ fontSize: 14, fontWeight: 800, color: "#1f2430" }}>EZ Agent interview evaluation</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 9, padding: "10px 12px", background: "#f0fbf5", border: "1px solid #c7ecd6", borderRadius: 9, marginBottom: 16 }}>
              <span style={{ fontSize: 12, fontWeight: 800, color: "#1a7f4b" }}>HIGH ALIGNMENT</span>
              <span style={{ fontSize: 11.5, color: "#3c4854" }}>Completed Apr 6 · 21 min</span>
            </div>

            <ExtAnalysis />

            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {EXT_QA.map((q, i) => <ExtQuestionCard key={i} q={q} defaultOpen={i === 0} />)}
            </div>
          </>
        ) : view === "generate" ? (
          <>
            <button onClick={() => { setView("eval"); setGen("idle"); }} style={{ display: "inline-flex", alignItems: "center", gap: 6, border: "none", background: "transparent", cursor: "pointer", fontFamily: "inherit", color: "#0071c5", fontSize: 13, fontWeight: 600, padding: 0, marginBottom: 14 }}>
              <Icon name="chevron-left" size={16} color="#0071c5" /> Evaluation
            </button>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
              <span style={{ fontSize: 15, fontWeight: 800, color: "#1f2430" }}>Scorecard responses</span>
            </div>
            {gen === "loading" ? (
              <div style={{ textAlign: "center", padding: "44px 16px" }}>
                <EzWorking size={30} />
                <div style={{ fontSize: 13.5, fontWeight: 700, color: "#1f2430", marginTop: 16 }}>Reading the ATS scorecard...</div>
                <div style={{ fontSize: 12, color: "#9aa1ab", marginTop: 4 }}>Generating a response for each question</div>
              </div>
            ) : (
              <>
                <div style={{ fontSize: 12, color: "#6b7280", lineHeight: 1.5, marginBottom: 12 }}>EZ Agent generated a response for each question in the ATS scorecard. Copy each one into the Oracle scorecard.</div>
                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  {ATS_RESPONSES.map((r, i) => (
                    <div key={i} style={{ border: "1px solid #e6e6e8", borderRadius: 11, padding: "13px 14px" }}>
                      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10, marginBottom: 8 }}>
                        <span style={{ fontSize: 13, fontWeight: 700, color: "#1f2430" }}>{r.q}</span>
                        <ExtCopyBtn text={r.rating + " \u2014 " + r.text} />
                      </div>
                      <ExtMatchTag match={r.rating} />
                      <div style={{ fontSize: 12, color: "#3c4854", lineHeight: 1.55, marginTop: 8 }}>{r.text}</div>
                    </div>
                  ))}
                </div>
              </>
            )}
          </>
        ) : (
          <>
            <button onClick={() => setView("eval")} style={{ display: "inline-flex", alignItems: "center", gap: 6, border: "none", background: "transparent", cursor: "pointer", fontFamily: "inherit", color: "#0071c5", fontSize: 13, fontWeight: 600, padding: 0, marginBottom: 14 }}>
              <Icon name="chevron-left" size={16} color="#0071c5" /> Evaluation
            </button>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
              <span style={{ fontSize: 15, fontWeight: 800, color: "#1f2430" }}>Scorecard</span>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 16 }}>
              {EXT_COMPETENCIES.map((c, i) => (
                <div key={c.name} style={{ border: "1px solid #e6e6e8", borderRadius: 11, padding: "13px 14px" }}>
                  <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10, marginBottom: 8 }}>
                    <span style={{ fontSize: 13, fontWeight: 700, color: "#1f2430" }}><span style={{ color: "#9aa1ab", marginRight: 6 }}>{i + 1}.</span>{c.name}</span>
                    <ExtMatchTag match={c.match} />
                  </div>
                  <div style={{ display: "inline-flex", alignItems: "center", gap: 6, fontSize: 11, fontWeight: 700, color: "#0071c5", background: "#eaf2ff", padding: "3px 8px", borderRadius: 6, marginBottom: 8 }}>
                    <EzMark size={12} /> Filled by EZ Agent
                  </div>
                  <div style={{ fontSize: 12, color: "#3c4854", lineHeight: 1.55 }}>{c.note}</div>
                </div>
              ))}
            </div>

            <div style={{ border: "1px solid #e6e6e8", borderRadius: 11, padding: "14px", marginBottom: 18 }}>
              <div style={{ fontSize: 13, fontWeight: 800, color: "#1f2430", marginBottom: 10 }}>Did the candidate pass the interview?</div>
              <div style={{ display: "inline-flex", alignItems: "center", gap: 7, border: "1px solid #1a9e6a", background: "#e9f9f1", color: "#1a7f4b", fontSize: 13, fontWeight: 700, padding: "8px 16px", borderRadius: 10 }}>
                <Icon name="check" size={15} color="#1a7f4b" /> Strong yes
              </div>
            </div>

            <button onClick={onSync} disabled={synced} style={{
              width: "100%", border: "none", cursor: synced ? "default" : "pointer", fontFamily: "inherit",
              background: synced ? "#e3f6ec" : "#0071c5", color: synced ? "#1a7f4b" : "#fff",
              fontSize: 14, fontWeight: 700, padding: "0 16px", height: 46, borderRadius: 10,
              display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 8,
            }}>
              {synced
                ? <><Icon name="check" size={17} color="#1a7f4b" /> Updated in ATS</>
                : <><Icon name="upload" size={16} color="#fff" /> Update in ATS — one click</>}
            </button>
            <div style={{ fontSize: 11.5, color: "#9aa1ab", textAlign: "center", marginTop: 8, lineHeight: 1.5 }}>
              {synced ? "Synced to Oracle Recruiting Cloud · attributed to hireEZ" : "Writes the EZ Agent evaluation & scorecard into Oracle Recruiting Cloud"}
            </div>
          </>
        )}
      </div>
      {view === "eval" && (
        <div style={{ flex: "none", padding: "12px 14px", borderTop: "1px solid #e7eaf2", background: "#fff" }}>
          <button onClick={startGenerate} style={{
            width: "100%", cursor: "pointer", fontFamily: "inherit",
            background: "#fff", border: "1.5px solid #0071c5", color: "#0071c5",
            fontSize: 14, fontWeight: 700, padding: "0 16px", height: 44, borderRadius: 10,
            display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 8,
          }}>
            Submit scorecard in ATS
          </button>
        </div>
      )}
    </div>
  );
}

function CrmAtsView() {
  const tabs = [{ id: "ats", title: "Alexis Steed · Recruiting Cloud", url: "recruiting.oraclecloud.com/hcmUI/candidate/alexis-steed", fav: "generic" }];
  const [extOpen, setExtOpen] = useState(true);
  const [synced, setSynced] = useState(false);
  const [atsScorecard, setAtsScorecard] = useState(false);
  const [toast, setToast] = useState(null);
  useEffect(() => { if (window.lucide) window.lucide.createIcons(); });
  useEffect(() => { if (!toast) return; const t = setTimeout(() => setToast(null), 2800); return () => clearTimeout(t); }, [toast]);

  const doSync = () => { setSynced(true); setToast({ msg: "Scorecard synced to Oracle Recruiting Cloud", icon: "check" }); };

  return (
    <div style={{ position: "relative", flex: 1, minHeight: 0, display: "flex", flexDirection: "row", overflow: "hidden" }}>
      <div style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column" }}>
        <BrowserShell tabs={tabs} activeId="ats" onActivate={() => {}} onClose={() => {}} onNewTab={() => {}}>
          <AtsApplicantPage synced={synced} scorecardOpen={atsScorecard} />
        </BrowserShell>
      </div>

      {/* floating EZ launcher (pinned to right edge) */}
      {!extOpen && (
        <button onClick={() => setExtOpen(true)} title="Open hireEZ" style={{
          position: "absolute", top: 120, right: 0, zIndex: 34, border: "none", cursor: "pointer",
          background: "#fff", borderRadius: "12px 0 0 12px", padding: "10px 12px 10px 14px",
          boxShadow: "-6px 4px 20px rgba(7,7,7,.16)", display: "inline-flex", alignItems: "center", gap: 0,
        }}>
          <EzBadge size={30} />
        </button>
      )}

      {extOpen && <HireezExtension onClose={() => setExtOpen(false)} onSync={doSync} synced={synced} onOpenAtsScorecard={() => setAtsScorecard(true)} />}

      <Toast toast={toast} />
    </div>
  );
}

function InterviewKitDrawer({ onClose }) {
  return (
    <>
      <div onClick={onClose} style={{ position: "fixed", inset: 0, background: "rgba(7,7,7,.28)", zIndex: 50, animation: "nvOverlayIn 160ms ease-out" }} />
      <div style={{
        position: "fixed", top: 0, right: 0, bottom: 0, width: 1180, maxWidth: "97vw", background: "#f7f8fa",
        boxShadow: "-12px 0 48px rgba(7,7,7,.16)", zIndex: 51, display: "flex", flexDirection: "column",
        animation: "nvDrawerIn 240ms cubic-bezier(.22,.61,.36,1)",
      }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "16px 22px", flex: "none" }}>
          <h1 style={{ margin: 0, fontSize: 22, fontWeight: 800, color: "#070707", letterSpacing: "-0.3px" }}>
            Interview kit: Alexis Steed · Further round interview
          </h1>
          <IconBtn icon="x" title="Close" onClick={onClose} />
        </div>
        <div style={{ flex: 1, minHeight: 0, display: "flex", flexDirection: "column" }}>
          <InterviewQuestions kitMode />
        </div>
      </div>
    </>
  );
}

function CrmInterviewees({ initialRows = CRM_ROWS, onViewInAts }) {
  const [rows, setRows] = useState(initialRows);
  const [profile, setProfile] = useState(null);
  const [inviteCand, setInviteCand] = useState(null);
  const [iqOpen, setIqOpen] = useState(false);
  const [scCand, setScCand] = useState(null);
  const [scored, setScored] = useState({});
  useEffect(() => { if (window.lucide) window.lucide.createIcons(); });

  const scheduleInvite = () => {
    const nm = inviteCand && inviteCand.name;
    if (nm) {
      setRows((rs) => rs.map((r) => r.name === nm ? { ...r, m: "collecting" } : r));
      setTimeout(() => {
        setRows((rs) => rs.map((r) => r.name === nm ? { ...r, m: "scheduled" } : r));
      }, 10000);
    }
    setInviteCand(null);
  };

  return (
    <div style={{ flex: 1, minHeight: 0, display: "flex", flexDirection: "column" }}>
      <TopNav />
      <div className="app-scroll nv-scroll">
        <ProjectHeader />
        <div style={{ display: "flex", minHeight: 0, alignItems: "flex-start" }}>
          <CrmFilterRail />
          <div style={{ flex: 1, minWidth: 0, padding: "16px 28px 90px", background: "#f7f8fa" }}>
            <div style={{ background: "#fff", border: "1px solid #e6e6e8", borderRadius: 10, overflow: "hidden" }}>
              {/* header */}
              <div style={{ display: "grid", gridTemplateColumns: CRM_GRID, columnGap: 20, padding: "16px 24px" }}>
                <span style={{ fontSize: 14, color: "#3c4043", fontWeight: 700 }}>Candidates</span>
                <span style={{ display: "inline-flex", alignItems: "center", gap: 7, fontSize: 14, color: "#3c4043", fontWeight: 700 }}>
                  <Icon name="workflow" size={16} color="#36b37e" /> ATS stage
                </span>
                <span style={{ fontSize: 14, color: "#3c4043", fontWeight: 700 }}>Meeting information</span>
                <span />
              </div>
              {rows.map((r) => (
                <CrmRow key={r.name} r={r}
                  onInvite={() => setInviteCand({ name: r.name, title: r.role, company: r.company.replace(/^@\s*/, "") })}
                  onInterviewKit={() => setIqOpen(true)}
                  onViewDetails={() => setProfile({ name: "Alexis Steed", title: "Customer Success Manager - Key Accounts", company: "AppFolio, Inc.", avatar: "../assets/avatars/01.jpg", loc: "Dallas, Texas, United States", id: "alexis" })}
                  onSubmitScorecard={() => setScCand({ name: "Alexis Steed", title: "Customer Success Manager - Key Accounts", company: "AppFolio, Inc.", avatar: "../assets/avatars/01.jpg", loc: "Dallas, Texas, United States", id: "alexis", rowName: r.name, view: !!scored[r.name], data: scored[r.name] || null })}
                  scored={!!scored[r.name]}
                  onViewInAts={onViewInAts} />
              ))}
            </div>
          </div>
        </div>
      </div>
      {inviteCand && (
        <AdvanceDrawer
          cand={inviteCand} inviteMode
          onClose={() => setInviteCand(null)}
          onSchedule={scheduleInvite}
        />
      )}
      {iqOpen && <InterviewKitDrawer onClose={() => setIqOpen(false)} />}
      {scCand && <ScorecardDrawer cand={scCand} readOnly={scCand.view} initial={scCand.data} onViewInAts={onViewInAts ? () => { setScCand(null); onViewInAts(); } : undefined} onClose={() => setScCand(null)} onSubmit={(data) => { setScored((s) => ({ ...s, [scCand.rowName]: data })); setScCand(null); }} />}
      {profile && (
        <ProfileDrawer cand={profile} initialTab={profile.scorecardTab ? "Scorecard" : "Profile"} scorecardBanner onClose={() => setProfile(null)} onAdvance={() => setProfile(null)} onReject={() => setProfile(null)} onReviewScorecard={() => {}} />
      )}
    </div>
  );
}

function CrmPipeline() {
  const [step, setStep] = useState(1);
  const [profile, setProfile] = useState(null);
  const [toast, setToast] = useState(null);
  useEffect(() => { if (window.lucide) window.lucide.createIcons(); });
  useEffect(() => { if (!toast) return; const t = setTimeout(() => setToast(null), 2600); return () => clearTimeout(t); }, [toast]);
  const showToast = (t) => setToast(t);
  const openProfile = (c, opts = {}) => setProfile({ cand: c, ...opts });
  const crmSteps = [
    ...DEMO_STEPS.map((s) => s.n === 1 ? { ...s, label: "Schedule in-person meeting" } : s.n === 4 ? { ...s, sub: "Insights & scorecard · Recruiter view" } : s),
    { n: 5, label: "Interview summary email", sub: "Interviewer gets the recap" },
    { n: 6, label: "View applicant in ATS", sub: "Synced feedback in your ATS" },
  ];

  return (
    <div style={{ flex: 1, minHeight: 0, display: "flex", flexDirection: "column" }}>
      <StepNav step={step} steps={crmSteps} onStep={(s) => { setStep(s); setProfile(null); }} />
      {step === 1 && <CrmInterviewees onViewInAts={() => setStep(6)} />}
      {step === 2 && <Step2Browser toast={(m) => showToast({ msg: m, icon: "external-link" })} />}
      {step === 3 && <Zoom />}
      {step === 4 && <CrmInterviewees initialRows={CRM_ROWS_POST} onViewInAts={() => setStep(6)} />}
      {step === 5 && <CrmSummaryEmail />}
      {step === 6 && <CrmAtsView />}
      {profile && (
        <ProfileDrawer
          cand={profile.cand} initialTab={profile.initialTab || "Profile"} scorecardBanner={!!profile.scorecardBanner}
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

Object.assign(window, { CrmPipeline, CrmInterviewees, EzBadge });
