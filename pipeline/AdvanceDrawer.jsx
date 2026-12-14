// AdvanceDrawer.jsx — "Advance candidate" drawer: stage select -> EZ Agent scheduling

function StageSelect({ value, onChange }) {
  const [open, setOpen] = useState(false);
  const opts = ["Further rounds", "Offer", "Hired"];
  return (
    <div style={{ position: "relative" }}>
      <button onClick={() => setOpen((o) => !o)} style={{
        width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between",
        height: 46, padding: "0 16px", border: `1px solid ${open ? "#0071c5" : "#d7d7d9"}`, borderRadius: 8,
        background: "#fff", cursor: "pointer", fontFamily: "inherit", fontSize: 15, fontWeight: 500,
        color: value ? "#070707" : "#737478",
        boxShadow: open ? "0 0 0 4px #bfe0ff" : "none", transition: "box-shadow 120ms ease, border-color 120ms ease",
      }}>
        {value || "Select a stage"}
        <Icon name={open ? "chevron-up" : "chevron-down"} size={18} color="#3c4043" />
      </button>
      {open && (
        <div className="nv-fade-up" style={{
          position: "absolute", top: 52, left: 0, width: "100%", background: "#fff", border: "1px solid #e6e6e8",
          borderRadius: 8, boxShadow: "0 14px 44px rgba(7,7,7,.16)", zIndex: 30, padding: 6,
        }}>
          {opts.map((o) => (
            <div key={o} onClick={() => { onChange(o); setOpen(false); }} style={{
              padding: "11px 12px", borderRadius: 7, cursor: "pointer", fontSize: 15, color: "#070707",
              background: value === o ? "#f2f3f5" : "transparent",
            }} onMouseEnter={(e) => (e.currentTarget.style.background = "#f4f7fb")}
              onMouseLeave={(e) => (e.currentTarget.style.background = value === o ? "#f2f3f5" : "transparent")}>{o}</div>
          ))}
        </div>
      )}
    </div>
  );
}

function MetaRow({ icon, children }) {
  return (
    <div style={{ display: "flex", alignItems: "flex-start", gap: 11, fontSize: 14.5, color: "#3c4043" }}>
      <span style={{ paddingTop: 1 }}><Icon name={icon} size={18} color="#3c4043" /></span>
      <div>{children}</div>
    </div>
  );
}

function ExpectRow({ icon, title, body }) {
  return (
    <div style={{ display: "flex", gap: 11 }}>
      <span style={{ paddingTop: 2 }}><Icon name={icon} size={17} color="#3c4043" /></span>
      <div style={{ fontSize: 13.5, color: "#3c4043", lineHeight: 1.5 }}>
        <b style={{ color: "#070707", fontWeight: 700 }}>{title}</b> {body}
      </div>
    </div>
  );
}

function AdvanceDrawer({ cand, onClose, onSchedule, initialStage = null, inviteMode = false }) {
  const [stage, setStage] = useState(inviteMode ? "Further rounds" : initialStage);
  const [invite, setInvite] = useState(true);
  const [aiNotes, setAiNotes] = useState(true);
  const [platform, setPlatform] = useState("Zoom");
  const notetakerOk = platform === "Zoom" || platform === "Microsoft Teams";
  const isFurther = stage === "Further rounds";

  const cta = isFurther && invite
    ? <Button variant="ai" size="lg" ezIcon onClick={() => onSchedule(cand)}>Schedule with AI</Button>
    : <Button variant="primary" size="lg" disabled={!stage} onClick={() => onSchedule(cand, false)}>Advance</Button>;

  return (
    <>
      <div onClick={onClose} style={{ position: "fixed", inset: 0, background: "rgba(7,7,7,.28)", zIndex: 50, animation: "nvOverlayIn 160ms ease-out" }} />
      <div className="nv-scroll" style={{
        position: "fixed", top: 0, right: 0, bottom: 0, width: 600, maxWidth: "94vw", background: "#fff",
        boxShadow: "-12px 0 48px rgba(7,7,7,.16)", zIndex: 51, display: "flex", flexDirection: "column",
        animation: "nvDrawerIn 220ms cubic-bezier(.22,.61,.36,1)",
      }}>
        {/* header */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "26px 30px 18px", flex: "none" }}>
          <h2 style={{ margin: 0, fontSize: 22, fontWeight: 800, color: "#070707", letterSpacing: "-0.3px" }}>{inviteMode ? "Invite to interview" : "Advance candidate"}</h2>
          <IconBtn icon="x" title="Close" onClick={onClose} />
        </div>

        {/* body */}
        <div className="nv-scroll" style={{ flex: 1, overflow: "auto", padding: "0 30px 24px" }}>
          {!inviteMode && (
            <>
              <div style={{ fontSize: 14.5, fontWeight: 700, color: "#3c4043", marginBottom: 9 }}>To stage</div>
              <StageSelect value={stage} onChange={setStage} />
            </>
          )}

          {isFurther && (
            <div className="nv-fade-up" style={{ marginTop: inviteMode ? 4 : 26 }}>
              {/* invite toggle */}
              {!inviteMode && (
                <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 16 }}>
                  <div>
                    <div style={{ fontSize: 15.5, fontWeight: 700, color: "#070707" }}>Invite to interview</div>
                    <div style={{ fontSize: 13.5, color: "#737478", marginTop: 3 }}>Send interview invite while advancing</div>
                  </div>
                  <Toggle on={invite} onChange={setInvite} />
                </div>
              )}

              {invite && (
                <div className="nv-fade-up">
                  <p style={{ fontSize: 14.5, color: "#3c4043", lineHeight: 1.55, margin: "18px 0 0" }}>
                    EZ Agent will autonomously coordinate with the candidate and interviewers to find the best time and schedule interview.
                  </p>

                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", margin: "26px 0 16px" }}>
                    <h3 style={{ margin: 0, fontSize: 16.5, fontWeight: 800, color: "#070707" }}>You are scheduling an interview for Further round</h3>
                    <IconBtn icon="square-pen" size={30} title="Edit" />
                  </div>

                  <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                    <MetaRow icon="users">Interviewers - Sanjay Sen</MetaRow>
                    <MetaRow icon="video">Video · {platform}</MetaRow>
                    <MetaRow icon="clock">15 - min</MetaRow>
                    <MetaRow icon="calendar">
                      Interview between Jun 9, 2026 - Sep 1, 2026
                      <div style={{ fontSize: 12.5, color: "#939499", marginTop: 4, maxWidth: 440, lineHeight: 1.5 }}>
                        Dates shown in your timezone. Actual availability will adjust to each interviewer's timezone.
                      </div>
                    </MetaRow>
                  </div>

                  {/* demo-only platform switcher */}
                  <div style={{ marginTop: 18 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 6, fontSize: 10.5, fontWeight: 700, letterSpacing: ".06em", textTransform: "uppercase", color: "#b06a00" }}>
                      <Icon name="flask-conical" size={12} /> Demo only · meeting platform
                    </div>
                    <div style={{ display: "inline-flex", padding: 2, gap: 2, background: "#fff7e6", border: "1px dashed #e0b64d", borderRadius: 8 }}>
                      {["Zoom", "Microsoft Teams", "Google Meet"].map((p) => (
                        <button key={p} onClick={() => setPlatform(p)} style={{ border: "none", cursor: "pointer", fontFamily: "inherit", fontSize: 12, fontWeight: 600, padding: "4px 9px", borderRadius: 6, background: platform === p ? "#fff" : "transparent", color: platform === p ? "#202124" : "#8a6d3b", boxShadow: platform === p ? "0 1px 2px rgba(7,7,7,.12)" : "none" }}>{p}</button>
                      ))}
                    </div>
                  </div>

                  {/* AI note-taking toggle */}
                  <div style={{ border: "1px solid #e6e8eb", borderRadius: 12, marginTop: 10, background: notetakerOk ? "#fff" : "#fafafa" }}>
                    <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 16, padding: "16px 18px" }}>
                      <div style={{ display: "flex", gap: 12, opacity: notetakerOk ? 1 : 0.55 }}>
                        <EzBadge size={26} />
                        <div>
                          <div style={{ fontSize: 15, fontWeight: 700, color: "#070707" }}>EZ Notetaker</div>
                          <div style={{ fontSize: 13.5, color: "#737478", marginTop: 3, maxWidth: 400, lineHeight: 1.5 }}>EZ Agent joins the call to transcribe and capture structured notes. Turn off for a private, unrecorded interview.</div>
                        </div>
                      </div>
                      <Toggle on={notetakerOk && aiNotes} onChange={setAiNotes} disabled={!notetakerOk} />
                    </div>
                    {!notetakerOk && (
                      <div className="nv-fade-up" style={{ display: "flex", gap: 10, alignItems: "flex-start", borderTop: "1px solid #e6e8eb", background: "#FFF4DC", borderRadius: "0 0 11px 11px", padding: "12px 18px" }}>
                        <span style={{ paddingTop: 1 }}><Icon name="info" size={16} color="#92670a" /></span>
                        <div style={{ fontSize: 13, color: "#5c4708", lineHeight: 1.5 }}>
                          <b style={{ color: "#92670a", fontWeight: 700 }}>Not available for {platform}.</b> EZ Notetaker can only join Zoom and Microsoft Teams calls. This interview will run without transcription, notes, or an auto-filled scorecard.
                          <div style={{ marginTop: 6 }}>
                            <a href="#" onClick={(e) => { e.preventDefault(); setPlatform("Zoom"); }} style={{ fontSize: 13, fontWeight: 600 }}>Switch to a supported platform</a>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  <div style={{ border: "1px solid #cfe3f7", background: "#fbfdff", borderRadius: 12, padding: 20, marginTop: 26 }}>
                    <div style={{ fontSize: 15.5, fontWeight: 800, color: "#070707", marginBottom: 14 }}>What to expect</div>
                    <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                      <ExpectRow icon="mail" title="Autonomous scheduling:" body="EZ Agent will independently communicate via email or SMS with all guests to collect availability, match schedules, and send confirmations." />
                      <ExpectRow icon="message-square" title="Seek human intervention:" body="We will notify you of any issues that need human intervention." />
                    </div>
                    <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 14 }}>
                      <a href="#" onClick={(e) => e.preventDefault()} style={{ fontSize: 14, fontWeight: 600, display: "inline-flex", alignItems: "center", gap: 6 }}>
                        <Icon name="external-link" size={15} /> Try a demo scheduling
                      </a>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {stage && !isFurther && (
            <p className="nv-fade-up" style={{ fontSize: 14.5, color: "#3c4043", lineHeight: 1.55, marginTop: 22 }}>
              {cand.name} will be advanced to <b>{stage}</b>. No interview scheduling is required for this stage.
            </p>
          )}
        </div>

        {/* footer */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "16px 30px", borderTop: "1px solid #eef0f2", flex: "none" }}>
          <Button variant="secondary" size="lg" onClick={onClose}>Cancel</Button>
          {cta}
        </div>
      </div>
    </>
  );
}

Object.assign(window, { AdvanceDrawer });
