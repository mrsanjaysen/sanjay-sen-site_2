// Gmail.jsx — Step 2: interview-confirmation emails viewed in Gmail

function GmailLogo() {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
      <svg width="30" height="22" viewBox="0 0 52 40" aria-label="Gmail">
        <path fill="#4285F4" d="M3.6 40h7.3V22.2L0 14v22.4C0 38.4 1.6 40 3.6 40z" />
        <path fill="#34A853" d="M41.1 40h7.3c2 0 3.6-1.6 3.6-3.6V14L41.1 22.2z" />
        <path fill="#FBBC04" d="M41.1 7.3v14.9L52 14V9.1c0-4.5-5.2-7.1-8.8-4.4z" />
        <path fill="#EA4335" d="M10.9 22.2V7.3L26 18.6 41.1 7.3v14.9L26 33.5z" />
        <path fill="#C5221F" d="M0 9.1V14l10.9 8.2V7.3L8.8 4.7C5.2 2 0 4.6 0 9.1z" />
      </svg>
      <span style={{ fontSize: 21, color: "#5f6368", fontWeight: 400, letterSpacing: "-0.5px" }}>Gmail</span>
    </div>
  );
}

function GmailLink({ children, onClick }) {
  return <a href="#" onClick={(e) => { e.preventDefault(); onClick && onClick(); }} style={{ color: "#1a73e8", textDecoration: "none" }}>{children}</a>;
}

function HMEmailBody({ onQuestions, onScorecard, onResume, toast }) {
  return (
    <div style={{ fontSize: 14.5, color: "#202124", lineHeight: 1.75, fontFamily: "'Manrope',sans-serif" }}>
      <p style={{ margin: "0 0 16px" }}>Hi Sanjay,</p>
      <p style={{ margin: "0 0 18px" }}>The interview for the <b>Enterprise Account Manager</b> role has been confirmed.</p>
      <p style={{ margin: "0 0 6px" }}>Interview details:</p>
      <p style={{ margin: "0 0 18px" }}>
        <b>Candidate:</b> Alexis Steed<br />
        <b>Interview type:</b> Further round<br />
        <b>Date &amp; time:</b> Mon, Jun 22, 2026 · 2:00–2:30 PM (EDT)
      </p>
      <p style={{ margin: "0 0 4px" }}><b>Interview kit:</b></p>
      <p style={{ margin: "0 0 20px", lineHeight: 2 }}>
        <GmailLink onClick={onQuestions}>Interview prep</GmailLink> <span style={{ color: "#80868b", fontSize: 12 }}>(opens in new tab)</span><br />
        <GmailLink onClick={onScorecard}>Fill scorecard</GmailLink>
      </p>
      <hr style={{ border: "none", borderTop: "1px solid #e8eaed", margin: "0 0 18px" }} />
      <p style={{ margin: "0 0 4px" }}><b>Join Zoom Meeting</b></p>
      <p style={{ margin: "0 0 18px", wordBreak: "break-all" }}>
        <GmailLink onClick={() => toast("Opening Zoom — see Step 3")}>https://hireez.zoom.us/j/94644135570 pwd=M056Ym5BS2pZeDRkcGJFRWs2eHNXQT09</GmailLink><br />
        <span style={{ color: "#202124" }}>Meeting ID: 946 4413 5570</span><br />
        <span style={{ color: "#202124" }}>Passcode: 615558</span>
      </p>
      <p style={{ margin: "0 0 4px" }}><b>Reschedule meeting</b></p>
      <p style={{ margin: "0 0 22px" }}><GmailLink onClick={() => toast("Reschedule link")}>https://app.hireez.com/reschedule</GmailLink></p>
      <p style={{ margin: 0 }}>Thanks,<br />Alex Rivera<br /><span style={{ color: "#5f6368" }}>Recruiter · hireEZ</span></p>
    </div>
  );
}

function CandidateEmailBody({ toast }) {
  const [optedOut, setOptedOut] = useState(false);
  return (
    <div style={{ fontSize: 14.5, color: "#202124", lineHeight: 1.75 }}>
      <p style={{ margin: "0 0 16px" }}>Hi Alexis,</p>
      <p style={{ margin: "0 0 18px" }}>Your interview for the <b>Enterprise Account Manager</b> role has been confirmed. We look forward to speaking with you.</p>
      <p style={{ margin: "0 0 6px" }}>Interview details:</p>
      <p style={{ margin: "0 0 18px" }}>
        <b>Interview type:</b> Further round<br />
        <b>Date &amp; time:</b> Mon, Jun 22, 2026 · 2:00–2:30 PM (EDT)<br />
        <b>Interviewer:</b> Sanjay Sen, Hiring Manager
      </p>
      <hr style={{ border: "none", borderTop: "1px solid #e8eaed", margin: "0 0 18px" }} />
      <p style={{ margin: "0 0 4px" }}><b>Join Zoom Meeting</b></p>
      <p style={{ margin: "0 0 18px", wordBreak: "break-all" }}>
        <GmailLink onClick={() => toast("Opening Zoom — see Step 3")}>https://hireez.zoom.us/j/94644135570 pwd=M056Ym5BS2pZeDRkcGJFRWs2eHNXQT09</GmailLink><br />
        <span>Meeting ID: 946 4413 5570</span><br />
        <span>Passcode: 615558</span>
      </p>
      <p style={{ margin: "0 0 4px" }}><b>Need to reschedule?</b></p>
      <p style={{ margin: "0 0 22px" }}><GmailLink onClick={() => toast("Reschedule link")}>https://app.hireez.com/reschedule</GmailLink></p>

      <div style={{ border: "1px solid #e8eaed", borderRadius: 10, padding: "16px 18px", margin: "0 0 22px", background: "#f8fafc" }}>
        <p style={{ margin: "0 0 8px", fontWeight: 600, color: "#202124" }}>A note on EZ Notetaker</p>
        <p style={{ margin: "0 0 12px", color: "#3c4043" }}>
          To help us give you our full attention, an AI assistant will take notes during your interview. It captures and summarizes the conversation so the team can review it fairly — <b>a human interviewer is always involved in every hiring decision.</b>
        </p>
        <p style={{ margin: "0 0 14px", color: "#3c4043" }}>
          You're welcome to take part with EZ Notetaker on. If you'd prefer to opt out, just let us know using the button below — it won't affect your candidacy in any way. <span style={{ color: "#5f6368" }}>No response is treated as agreement to EZ Notetaker.</span>
        </p>
        {optedOut ? (
          <div style={{ display: "flex", alignItems: "center", gap: 8, color: "#1e8e3e", fontWeight: 600 }}>
            <Icon name="check" size={16} color="#1e8e3e" />
            Your opt-out has been recorded. Your interview will not be captured by EZ Notetaker.
          </div>
        ) : (
          <button onClick={() => { setOptedOut(true); toast("Opt-out consent recorded"); }} style={{
            border: "1px solid #dadce0", cursor: "pointer", fontFamily: "inherit", background: "#fff",
            color: "#1a73e8", fontSize: 13.5, fontWeight: 600, padding: "8px 16px", borderRadius: 8,
          }}>Opt out of EZ Notetaker</button>
        )}
      </div>

      <p style={{ margin: 0 }}>Thanks,<br />Alex Rivera<br /><span style={{ color: "#5f6368" }}>Recruiter · hireEZ</span></p>
    </div>
  );
}

const GMAIL_THREADS = [
  { id: "hm", who: "to Sanjay Sen (Hiring manager)", subject: "Interview confirmed · Alexis Steed — Enterprise Account Manager", from: "Alex Rivera", fromEmail: "alex.rivera@hireez.com", avatar: "AR", tone: "info", time: "2:14 PM", preview: "Hi Sanjay, The interview for the Enterprise Account Manager role has been confirmed. Interview kit included." },
  { id: "cand", who: "to Alexis Steed (Candidate)", subject: "Your interview is confirmed — Enterprise Account Manager", from: "Alex Rivera", fromEmail: "alex.rivera@hireez.com", avatar: "AR", tone: "info", time: "2:14 PM", preview: "Hi Alexis, Your interview for the Enterprise Account Manager role has been confirmed. We look forward…" },
];

function Gmail({ onOpenQuestions, onOpenResume, toast }) {
  const [openId, setOpenId] = useState("hm");
  const open = GMAIL_THREADS.find((t) => t.id === openId);
  const railItems = [["inbox", "Inbox", 2], ["star", "Starred"], ["clock", "Snoozed"], ["send", "Sent"], ["file", "Drafts"]];

  return (
    <div style={{ flex: 1, minHeight: 0, display: "flex", flexDirection: "column", background: "#f6f8fc" }}>
      {/* gmail top bar */}
      <div style={{ display: "flex", alignItems: "center", gap: 16, height: 64, padding: "0 16px", background: "#f6f8fc", flex: "none" }}>
        <Icon name="menu" size={22} color="#5f6368" />
        <GmailLogo />
        <div style={{ flex: "0 1 600px", marginLeft: 18, display: "flex", alignItems: "center", gap: 12, height: 46, padding: "0 16px", background: "#eaf1fb", borderRadius: 12 }}>
          <Icon name="search" size={18} color="#5f6368" />
          <input placeholder="Search mail" style={{ border: "none", outline: "none", background: "transparent", fontSize: 14.5, width: "100%", color: "#202124" }} />
        </div>
        <div style={{ flex: 1 }} />
        <IconBtn icon="circle-help" title="Support" color="#5f6368" />
        <IconBtn icon="settings" title="Settings" color="#5f6368" />
        <IconBtn icon="grid-3x3" title="Apps" color="#5f6368" />
        <Avatar src="../assets/avatars/05.jpg" size={32} />
      </div>

      <div style={{ flex: 1, minHeight: 0, display: "flex", gap: 0 }}>
        {/* left rail */}
        <div style={{ width: 228, flex: "none", padding: "8px 12px" }}>
          <button style={{
            display: "inline-flex", alignItems: "center", gap: 12, border: "none", cursor: "pointer", fontFamily: "inherit",
            background: "#c2e7ff", color: "#001d35", fontSize: 14.5, fontWeight: 600, padding: "0 24px 0 16px", height: 48, borderRadius: 16, marginBottom: 14,
          }}>
            <Icon name="pencil" size={18} /> Compose
          </button>
          <div style={{ display: "flex", flexDirection: "column", gap: 1 }}>
            {railItems.map(([ic, label, n], i) => (
              <div key={label} style={{
                display: "flex", alignItems: "center", gap: 16, padding: "0 12px 0 18px", height: 36, borderRadius: 99, cursor: "pointer",
                background: i === 0 ? "#d3e3fd" : "transparent", color: i === 0 ? "#001d35" : "#202124", fontWeight: i === 0 ? 700 : 500, fontSize: 14,
              }}>
                <Icon name={ic} size={18} color={i === 0 ? "#001d35" : "#5f6368"} />
                <span style={{ flex: 1 }}>{label}</span>
                {n ? <span style={{ fontSize: 12.5, fontWeight: 700 }}>{n}</span> : null}
              </div>
            ))}
          </div>
        </div>

        {/* message area */}
        <div style={{ flex: 1, minWidth: 0, background: "#fff", borderTopLeftRadius: 16, border: "1px solid #e8eaed", borderRight: "none", borderBottom: "none", display: "flex", flexDirection: "column", overflow: "hidden" }}>
          {/* toolbar */}
          <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "10px 18px", borderBottom: "1px solid #f1f3f4", flex: "none", color: "#5f6368" }}>
            <Icon name="arrow-left" size={18} />
            <div style={{ width: 1, height: 18, background: "#e8eaed" }} />
            <Icon name="archive" size={18} /><Icon name="trash-2" size={18} /><Icon name="mail-open" size={18} /><Icon name="clock" size={18} />
            <div style={{ flex: 1 }} />
            <span style={{ fontSize: 12.5 }}>1 of 2</span>
            <Icon name="chevron-left" size={18} /><Icon name="chevron-right" size={18} />
          </div>

          <div className="nv-scroll" style={{ flex: 1, overflow: "auto", padding: "20px 40px 40px" }}>
            <div style={{ maxWidth: 820, margin: "0 auto" }}>
              {/* which-email tabs */}
              <div style={{ display: "flex", gap: 8, marginBottom: 18 }}>
                {GMAIL_THREADS.map((t) => (
                  <button key={t.id} onClick={() => setOpenId(t.id)} style={{
                    border: `1px solid ${openId === t.id ? "#1a73e8" : "#dadce0"}`, cursor: "pointer", fontFamily: "inherit",
                    background: openId === t.id ? "#e8f0fe" : "#fff", color: openId === t.id ? "#1a73e8" : "#5f6368",
                    fontSize: 12.5, fontWeight: 600, padding: "6px 12px", borderRadius: 99,
                  }}>{t.id === "hm" ? "Email to hiring manager" : "Email to candidate"}</button>
                ))}
              </div>

              <h1 style={{ fontSize: 22, fontWeight: 500, color: "#202124", margin: "0 0 18px" }}>{open.subject}</h1>

              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 22 }}>
                <Avatar initials={open.avatar} tone="warning" size={40} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 14, color: "#202124" }}>
                    <b style={{ fontWeight: 700 }}>{open.from}</b> <span style={{ color: "#5f6368" }}>&lt;{open.fromEmail}&gt;</span>
                  </div>
                  <div style={{ fontSize: 12.5, color: "#5f6368" }}>{open.who}</div>
                </div>
                <span style={{ fontSize: 12.5, color: "#5f6368" }}>{open.time} (0 minutes ago)</span>
                <Icon name="reply" size={18} color="#5f6368" />
                <Icon name="more-vertical" size={18} color="#5f6368" />
              </div>

              {openId === "hm"
                ? <HMEmailBody onQuestions={onOpenQuestions} onScorecard={() => toast("Opening scorecard")} onResume={onOpenResume} toast={toast} />
                : <CandidateEmailBody toast={toast} />}

              <div style={{ display: "flex", gap: 12, marginTop: 30 }}>
                <button style={replyBtn()}><Icon name="reply" size={16} /> Reply</button>
                <button style={replyBtn()}><Icon name="forward" size={16} /> Forward</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function replyBtn() {
  return { display: "inline-flex", alignItems: "center", gap: 8, border: "1px solid #dadce0", background: "#fff", cursor: "pointer", fontFamily: "inherit", fontSize: 14, fontWeight: 600, color: "#3c4043", padding: "8px 20px", borderRadius: 99 };
}

Object.assign(window, { Gmail });
