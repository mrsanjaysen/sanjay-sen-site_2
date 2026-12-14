// StepNav.jsx — top-level 4-step demo navigator

const DEMO_STEPS = [
  { n: 1, label: "Advance & schedule", sub: "Recruiter advances candidate" },
  { n: 2, label: "Emails sent", sub: "Candidate & hiring manager" },
  { n: 3, label: "Live interview", sub: "AI transcribes the conversation" },
  { n: 4, label: "Post-interview", sub: "Insights & scorecard" },
];

function StepNav({ step, onStep, steps = DEMO_STEPS }) {
  return (
    <div style={{
      flex: "none", display: "flex", alignItems: "center", gap: 12, height: 52, padding: "0 16px",
      background: "#131b2a", color: "#fff", borderBottom: "1px solid rgba(255,255,255,.08)",
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: 9, paddingRight: 8, borderRight: "1px solid rgba(255,255,255,.14)", height: 26 }}>
        <EzMark size={18} />
        <span style={{ fontSize: 13.5, fontWeight: 700, letterSpacing: "-0.2px", whiteSpace: "nowrap" }}>AI interview pipeline</span>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 4, flex: 1 }}>
        {steps.map((s, i) => {
          const active = step === s.n;
          const done = step > s.n;
          return (
            <React.Fragment key={s.n}>
              <button onClick={() => onStep(s.n)} style={{
                display: "flex", alignItems: "center", gap: 9, border: "none", cursor: "pointer", fontFamily: "inherit",
                background: active ? "rgba(67,193,235,.16)" : "transparent", padding: "6px 10px", borderRadius: 8,
                transition: "background 140ms ease",
              }}>
                <span style={{
                  width: 22, height: 22, borderRadius: 99, flex: "none", display: "inline-flex", alignItems: "center", justifyContent: "center",
                  fontSize: 12, fontWeight: 800,
                  background: active ? "linear-gradient(90deg,#2764FC,#43C1EB)" : done ? "rgba(67,193,235,.25)" : "rgba(255,255,255,.12)",
                  color: active || done ? "#fff" : "rgba(255,255,255,.65)",
                }}>{done ? "✓" : s.n}</span>
                <span style={{ textAlign: "left", lineHeight: 1.15 }}>
                  <span style={{ display: "block", fontSize: 13, fontWeight: 700, color: active ? "#fff" : "rgba(255,255,255,.82)", whiteSpace: "nowrap" }}>{s.label}</span>
                  <span style={{ display: "block", fontSize: 10.5, color: "rgba(255,255,255,.5)", whiteSpace: "nowrap" }}>{s.sub}</span>
                </span>
              </button>
              {i < steps.length - 1 && <span style={{ width: 10, height: 1, background: "rgba(255,255,255,.18)", flex: "none" }} />}
            </React.Fragment>
          );
        })}
      </div>
      <div style={{ display: "flex", gap: 8 }}>
        <button onClick={() => onStep(Math.max(1, step - 1))} disabled={step === 1} style={navBtn(step === 1)}>
          <Icon name="arrow-left" size={15} /> Back
        </button>
        <button onClick={() => onStep(Math.min(steps.length, step + 1))} disabled={step === steps.length} style={navBtn(step === steps.length, true)}>
          Next <Icon name="arrow-right" size={15} />
        </button>
      </div>
    </div>
  );
}

function navBtn(disabled, primary) {
  return {
    display: "inline-flex", alignItems: "center", gap: 6, border: "none", cursor: disabled ? "default" : "pointer",
    fontFamily: "inherit", fontSize: 13, fontWeight: 600, padding: "7px 14px", borderRadius: 8,
    background: disabled ? "rgba(255,255,255,.06)" : primary ? "linear-gradient(90deg,#2764FC,#43C1EB)" : "rgba(255,255,255,.12)",
    color: disabled ? "rgba(255,255,255,.3)" : "#fff",
  };
}

Object.assign(window, { StepNav, DEMO_STEPS });
