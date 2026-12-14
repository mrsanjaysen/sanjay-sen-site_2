// InterviewTable.jsx — interviewees pipeline table (Candidate / Sub-stage / Interview / Actions)

const IT_GRID = "34px minmax(320px,1.7fr) 200px minmax(260px,1.4fr) 168px";

function SubStageSelect() {
  const [open, setOpen] = useState(false);
  const [val, setVal] = useState("Interview");
  return (
    <div style={{ position: "relative", width: 168 }}>
      <button onClick={() => setOpen((o) => !o)} onBlur={() => setTimeout(() => setOpen(false), 120)} style={{
        width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 6,
        height: 34, padding: "0 10px", border: "1px solid #d7d7d9", borderRadius: 8, background: "#fff",
        cursor: "pointer", fontFamily: "inherit", fontSize: 13, color: val ? "#070707" : "#737478", fontWeight: 500,
      }}>
        {val || "Select a sub-stage"} <Icon name="chevron-down" size={15} color="#737478" />
      </button>
      {open && (
        <div className="nv-fade-up" style={{
          position: "absolute", top: 38, left: 0, width: "100%", background: "#fff", border: "1px solid #e6e6e8",
          borderRadius: 8, boxShadow: "0 12px 32px rgba(7,7,7,.14)", zIndex: 20, padding: 4,
        }}>
          {SUBSTAGES_FIRST.map((s) => (
            <div key={s} onMouseDown={() => { setVal(s); setOpen(false); }} style={{
              padding: "8px 10px", borderRadius: 6, cursor: "pointer", fontSize: 13, color: "#3c4043",
              background: val === s ? "#f2f3f5" : "transparent",
            }} onMouseEnter={(e) => (e.currentTarget.style.background = "#f6f7f9")}
              onMouseLeave={(e) => (e.currentTarget.style.background = val === s ? "#f2f3f5" : "transparent")}>{s}</div>
          ))}
        </div>
      )}
    </div>
  );
}

function ScorecardChip() {
  return (
    <div style={{ display: "inline-flex", alignItems: "center", gap: 5, marginTop: 12, color: "#737478", fontSize: 13 }}>
      (0)
    </div>
  );
}

function SocialRow({ socials }) {
  return (
    <div style={{ display: "flex", gap: 8, marginTop: 6 }}>
      {socials.map((s) => <Social key={s} name={s} size={15} />)}
    </div>
  );
}

function InterviewCell({ cand, onOpenProfile, onInvite }) {
  const st = cand.interview.state;
  if (st === "none") {
    return (
      <div>
        <div style={{ fontSize: 13.5, color: "#3c4043", lineHeight: 1.5 }}>Scheduling invite has not been sent.</div>
        <span style={{ fontSize: 13.5, fontWeight: 600, color: "#0071c5" }}>Invite to interview</span>
        <ScorecardChip />
      </div>
    );
  }
  if (st === "collecting") {
    return (
      <div>
        <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
          <EzWorking size={17} />
          <span className="ez-shimmer" style={{ fontSize: 13.5, whiteSpace: "nowrap" }}>EZ Agent is collecting availability</span>
        </div>
        <a href="#" onClick={(e) => { e.preventDefault(); onOpenProfile(cand); }} style={{ fontSize: 13.5, fontWeight: 600, display: "inline-block", marginTop: 3 }}>View details</a>
        <ScorecardChip />
      </div>
    );
  }
  // completed
  return (
    <div>
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 5 }}>
        <Tag tone="success">High alignment</Tag>
        <span style={{ width: 26, height: 24, borderRadius: 5, background: "#fff4dc", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
          <Icon name="flag" size={14} color="#cb8601" />
        </span>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
        <EzMark size={16} />
        <span style={{ fontSize: 13.5, color: "#3c4043", whiteSpace: "nowrap" }}>EZ Agent conversation completed</span>
      </div>
      <div style={{ fontSize: 13, color: "#737478", marginTop: 2 }}>Mon, Apr 6, 3:05 - 3:26 PM (EDT)</div>
      <a href="#" onClick={(e) => { e.preventDefault(); onOpenProfile(cand); }} style={{ fontSize: 13.5, fontWeight: 600, display: "inline-block", marginTop: 3 }}>View details</a>
      <ScorecardChip />
    </div>
  );
}

function CandidateRow({ cand, selected, onToggle, onAdvance, onReject, onOpenProfile, onInvite, isLast }) {
  const [hover, setHover] = useState(false);

  if (cand.restricted) {
    return (
      <div style={{
        display: "grid", gridTemplateColumns: IT_GRID, alignItems: "center", padding: "16px 22px",
        background: "#f4f5f7", borderBottom: isLast ? "none" : "1px solid #eef0f2",
      }}>
        <Checkbox checked={false} onChange={() => {}} />
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <Avatar restricted size={42} />
          <span style={{ fontSize: 14 }}><span style={{ color: "#0071c5", fontWeight: 700, letterSpacing: 1 }}>****</span> <span style={{ color: "#3c4043" }}>Contains Restricted Data</span></span>
        </div>
        <div /><div />
        <div><Button variant="secondary" size="md" style={{ width: 138 }} onClick={() => onReject(cand)}>Reject</Button></div>
      </div>
    );
  }

  return (
    <div onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)} style={{
      display: "grid", gridTemplateColumns: IT_GRID, alignItems: "start", padding: "18px 22px",
      background: selected ? "#f5faff" : hover ? "#fafbfc" : "#fff",
      borderBottom: isLast ? "none" : "1px solid #eef0f2", transition: "background 120ms ease",
    }}>
      <div style={{ paddingTop: 4 }}><Checkbox checked={selected} onChange={() => onToggle(cand.id)} /></div>

      {/* Candidate */}
      <div style={{ display: "flex", gap: 13, minWidth: 0 }}>
        <Avatar src={cand.avatar} size={44} />
        <div style={{ minWidth: 0 }}>
          <button onClick={() => onOpenProfile(cand)} style={{
            border: "none", background: "transparent", padding: 0, cursor: "pointer", fontFamily: "inherit",
            fontSize: 15, fontWeight: 700, color: "#0071c5", textAlign: "left",
          }}>{cand.name}</button>
          <div style={{ fontSize: 13.5, color: "#3c4043", marginTop: 3, lineHeight: 1.45 }}>
            {cand.title}
            <span style={{ color: "#737478", textDecoration: "underline", textDecorationColor: "#cdd0d4" }}> @{cand.company}</span>
          </div>
          <SocialRow socials={cand.socials} />
          <div style={{ marginTop: 10, display: "flex", flexDirection: "column", gap: 5 }}>
            {cand.edu && (
              <div style={{ display: "flex", alignItems: "center", gap: 7, fontSize: 13, color: "#737478" }}>
                <Icon name="graduation-cap" size={14} color="#939499" /> {cand.edu}
              </div>
            )}
            <div style={{ display: "flex", alignItems: "center", gap: 7, fontSize: 13, color: "#737478" }}>
              <Icon name="map-pin" size={14} color="#939499" /> {cand.loc}
            </div>
          </div>
        </div>
      </div>

      {/* Sub-stage */}
      <div style={{ paddingTop: 1 }}><SubStageSelect /></div>

      {/* Interview */}
      <div style={{ paddingTop: 1 }}><InterviewCell cand={cand} onOpenProfile={onOpenProfile} onInvite={onInvite} /></div>

      {/* Actions */}
      <div style={{ display: "flex", flexDirection: "column", gap: 10, paddingTop: 1 }}>
        <Button variant="secondary" size="md" style={{ width: 138 }} onClick={() => onAdvance(cand)}>Advance</Button>
        <Button variant="secondary" size="md" style={{ width: 138 }} onClick={() => onReject(cand)}>Reject</Button>
      </div>
    </div>
  );
}

function InterviewTable({ candidates, activeStage, selected, onToggle, onToggleAll, onAdvance, onReject, onOpenProfile, onInvite }) {
  const visible = candidates.filter((c) => c.stage === activeStage && !c.restricted);
  const selectable = visible.filter((c) => !c.restricted);
  const allSel = selectable.length > 0 && selectable.every((c) => selected.has(c.id));
  const someSel = selectable.some((c) => selected.has(c.id));

  return (
    <div style={{ flex: 1, minWidth: 0, padding: "16px 28px 90px", background: "#f7f8fa" }}>
      {/* bulk toolbar */}
      <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "4px 4px 14px" }}>
        <Checkbox checked={allSel} indeterminate={someSel && !allSel} onChange={onToggleAll} />
        <span style={{ fontSize: 14, color: "#3c4043" }}>{selected.size} selected</span>
        <Button variant="secondary" size="md" disabled={selected.size === 0}>Advance</Button>
        <Button variant="secondary" size="md" disabled={selected.size === 0}>Reject</Button>
        <div style={{ flex: 1 }} />
        <span style={{ display: "inline-flex", alignItems: "center", gap: 6, fontSize: 13.5, color: "#3c4043" }}>
          <Icon name="undo-2" size={15} color="#737478" /> Rejected interviewees (0)
        </span>
        <span style={{ display: "inline-flex", alignItems: "center", gap: 6, fontSize: 13.5, color: "#3c4043", cursor: "pointer" }}>
          Sort by: New to old <Icon name="chevron-down" size={15} color="#737478" />
        </span>
      </div>

      <div style={{ background: "#fff", border: "1px solid #e6e6e8", borderRadius: 10, overflow: "hidden" }}>
        {/* header */}
        <div style={{
          display: "grid", gridTemplateColumns: IT_GRID, alignItems: "center", padding: "14px 22px",
          borderBottom: "1px solid #e6e6e8", fontSize: 14, fontWeight: 700, color: "#3c4043",
        }}>
          <span />
          <span>Candidates</span>
          <span style={{ display: "inline-flex", alignItems: "center", gap: 5 }}>Sub-stage <Icon name="circle-help" size={14} color="#b1b2b5" /></span>
          <span style={{ display: "inline-flex", alignItems: "center", gap: 5 }}>Interview <Icon name="circle-help" size={14} color="#b1b2b5" /></span>
          <span>Actions</span>
        </div>

        {visible.length === 0 ? (
          <div style={{ padding: "60px 22px", textAlign: "center", color: "#737478", fontSize: 14 }}>No candidates in this stage yet.</div>
        ) : visible.map((c, i) => (
          <CandidateRow key={c.id} cand={c}
            selected={selected.has(c.id)} onToggle={onToggle}
            onAdvance={onAdvance} onReject={onReject} onOpenProfile={onOpenProfile} onInvite={onInvite}
            isLast={i === visible.length - 1} />
        ))}
      </div>
    </div>
  );
}

Object.assign(window, { InterviewTable });
