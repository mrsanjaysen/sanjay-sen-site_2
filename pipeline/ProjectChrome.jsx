// ProjectChrome.jsx — project title bar, sub-tabs, stage funnel, filter rail

function ProjectHeader() {
  const tabs = [
    { label: "Prospects", count: 179 },
    { label: "Applicants", count: 244 },
    { label: "Interviewees", count: 58, active: true },
  ];
  return (
    <div style={{ padding: "20px 28px 0", background: "#f7f8fa" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <h1 style={{ margin: 0, fontSize: 24, fontWeight: 800, color: "#070707", letterSpacing: "-0.3px" }}>
            Enterprise Account Manager
          </h1>
          <button style={{
            display: "inline-flex", alignItems: "center", gap: 6, border: "none", cursor: "pointer", fontFamily: "inherit",
            background: "#e3fcef", color: "#1a6b49", fontWeight: 700, fontSize: 13, padding: "4px 10px", borderRadius: 6,
          }}>Open <Icon name="chevron-down" size={14} /></button>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <IconBtn icon="bookmark" title="Save" />
          <IconBtn icon="share-2" title="Share" />
          <IconBtn icon="more-horizontal" title="More" />
        </div>
      </div>

      <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginTop: 14 }}>
        <div style={{ display: "flex", gap: 26 }}>
          {tabs.map((t) => (
            <button key={t.label} style={{
              border: "none", background: "transparent", cursor: "pointer", fontFamily: "inherit",
              padding: "0 0 12px", fontSize: 15, fontWeight: t.active ? 700 : 600,
              color: t.active ? "#070707" : "#737478",
              borderBottom: `2.5px solid ${t.active ? "#0071c5" : "transparent"}`,
            }}>
              {t.label} ({t.count})
            </button>
          ))}
        </div>
        <div style={{ display: "flex", gap: 22, paddingBottom: 12 }}>
          <a href="#" onClick={(e) => e.preventDefault()} style={{ fontSize: 14, fontWeight: 600 }}>Ideal candidate persona</a>
          <a href="#" onClick={(e) => e.preventDefault()} style={{ fontSize: 14, fontWeight: 600 }}>Project analytics</a>
        </div>
      </div>
    </div>
  );
}

function Funnel({ counts, active, onSelect }) {
  const notch = 17;
  return (
    <div style={{ display: "flex", gap: 3, padding: 3, background: "#fff", border: "1px solid #e6e6e8", borderRadius: 10, maxWidth: 720 }}>
      {STAGES.map((s, i) => {
        const isFirst = i === 0, isLast = i === STAGES.length - 1;
        const isActive = active === s.key;
        let clip;
        if (isFirst) clip = `polygon(0 0, calc(100% - ${notch}px) 0, 100% 50%, calc(100% - ${notch}px) 100%, 0 100%)`;
        else if (isLast) clip = `polygon(0 0, 100% 0, 100% 100%, 0 100%, ${notch}px 50%)`;
        else clip = `polygon(0 0, calc(100% - ${notch}px) 0, 100% 50%, calc(100% - ${notch}px) 100%, 0 100%, ${notch}px 50%)`;
        return (
          <button key={s.key} onClick={() => onSelect(s.key)} style={{
            flex: 1, border: "none", cursor: "pointer", fontFamily: "inherit", textAlign: "left",
            clipPath: clip, WebkitClipPath: clip,
            background: isActive ? "#e2f0ff" : "#f4f5f7",
            padding: `9px ${notch + 8}px 9px ${isFirst ? 14 : notch + 8}px`,
            transition: "background 140ms ease",
          }}>
            <div style={{ fontSize: 17, fontWeight: 800, color: isActive ? "#0071c5" : "#3c4043", lineHeight: 1.1 }}>{counts[s.key]}</div>
            <div style={{ fontSize: 12.5, fontWeight: 600, color: isActive ? "#0071c5" : "#737478", marginTop: 2 }}>{s.label}</div>
          </button>
        );
      })}
    </div>
  );
}

function FilterRail({ activeStage }) {
  const stageLabel = STAGES.find((s) => s.key === activeStage)?.label || "1st round";
  const subRows = activeStage === "first"
    ? [["Not yet invited", 0], ["Invited", 0], ["Scheduled", 0], ["Canceled", 0], ["No sub-stage", 36]]
    : activeStage === "further"
    ? [["Application review", 6], ["Application screening", 4], ["Phone screen", 3], ["Interview", 5], ["Assessment", 2], ["Background check", 2], ["Offer", 1], ["No sub-stage", 1]]
    : [["No sub-stage", 0]];
  const sections = ["Tags", "Activities", "Custom source", "Profile details", "Profile custom info"];
  return (
    <div style={{ width: 248, flex: "none", padding: "16px 16px 40px", borderRight: "1px solid #e6e6e8", background: "#f7f8fa" }}>
      <div style={{
        display: "flex", alignItems: "center", gap: 8, height: 38, padding: "0 12px",
        background: "#fff", border: "1px solid #d7d7d9", borderRadius: 8, marginBottom: 18,
      }}>
        <Icon name="search" size={15} color="#737478" />
        <input placeholder="Search keywords" style={{ border: "none", outline: "none", background: "transparent", fontSize: 13.5, width: "100%", color: "#070707" }} />
      </div>

      <div style={{ fontSize: 11, fontWeight: 700, color: "#939499", letterSpacing: 0.6, marginBottom: 10 }}>ALL FILTERS</div>

      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8, cursor: "pointer" }}>
        <Icon name="chevron-down" size={16} color="#3c4043" />
        <span style={{ fontSize: 14, fontWeight: 700, color: "#070707" }}>{stageLabel}</span>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 11, paddingLeft: 24, marginBottom: 18 }}>
        {subRows.map(([label, n]) => (
          <label key={label} style={{ display: "flex", alignItems: "center", gap: 9, cursor: "pointer", fontSize: 13.5, color: "#3c4043" }}>
            <Checkbox checked={false} onChange={() => {}} />
            <span>{label} <span style={{ color: "#939499" }}>({n})</span></span>
          </label>
        ))}
      </div>

      <div style={{ display: "flex", flexDirection: "column" }}>
        {sections.map((sec) => (
          <div key={sec} style={{ display: "flex", alignItems: "center", gap: 8, padding: "11px 0", cursor: "pointer", borderTop: "1px solid #eef0f2" }}>
            <Icon name="chevron-right" size={16} color="#737478" />
            <span style={{ fontSize: 14, fontWeight: 600, color: "#3c4043" }}>{sec}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

Object.assign(window, { ProjectHeader, Funnel, FilterRail });
