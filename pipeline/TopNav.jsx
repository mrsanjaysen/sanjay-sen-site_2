// TopNav.jsx — global hireEZ top navigation

function TopNav() {
  const navItems = [
    { label: "Projects", active: true },
    { label: "CRM", caret: true },
    { label: "Sourcing" },
    { label: "Campaigns" },
    { label: "Insights" },
    { label: "Reports" },
  ];
  return (
    <div style={{
      display: "flex", alignItems: "center", gap: 6, height: 56, padding: "0 20px",
      background: "#fff", borderBottom: "1px solid #e6e6e8", flex: "none",
    }}>
      <img src="../assets/hireez-wordmark.png" alt="hireEZ" style={{ height: 22, marginRight: 8 }} />

      <div style={{ display: "flex", alignItems: "center", gap: 2 }}>
        {navItems.map((it) => (
          <button key={it.label} style={{
            border: "none", cursor: "pointer", fontFamily: "inherit",
            display: "inline-flex", alignItems: "center", gap: 5,
            background: it.active ? "#e2f0ff" : "transparent",
            color: it.active ? "#0071c5" : "#3c4043",
            fontWeight: it.active ? 700 : 600, fontSize: 14,
            padding: "7px 12px", borderRadius: 8,
          }}>
            {it.label}
            {it.caret ? <Icon name="chevron-down" size={15} /> : null}
          </button>
        ))}
      </div>

      <div style={{ flex: 1 }} />

      <IconBtn icon="search" title="Search" />
      <IconBtn icon="mail" title="Inbox" />
      <IconBtn icon="calendar" title="Calendar" />
      <IconBtn icon="circle-help" title="Help" />

      <div style={{ position: "relative", margin: "0 4px" }}>
        <IconBtn icon="gift" title="What's new" color="#e85741" />
        <span style={{
          position: "absolute", top: -2, right: -4, background: "#e85741", color: "#fff",
          fontSize: 9.5, fontWeight: 800, borderRadius: 99, padding: "1px 4px", lineHeight: "12px",
          border: "1.5px solid #fff",
        }}>99+</span>
      </div>

      <button style={{
        display: "inline-flex", alignItems: "center", gap: 8, border: "1px solid #d7d7d9",
        background: "#fff", cursor: "pointer", fontFamily: "inherit", fontSize: 13.5, fontWeight: 600,
        color: "#070707", padding: "0 12px", height: 36, borderRadius: 99, marginLeft: 4,
      }}>
        Sales Demo - AIC <Icon name="chevron-down" size={15} color="#737478" />
      </button>

      <button style={{
        display: "inline-flex", alignItems: "center", gap: 8, cursor: "pointer", fontFamily: "inherit",
        fontSize: 13.5, fontWeight: 700, padding: "0 14px", height: 36, borderRadius: 99,
        background: "#fff", color: "#070707",
        border: "1.5px solid transparent",
        backgroundImage: "linear-gradient(#fff,#fff), linear-gradient(90deg,#2764FC,#43C1EB)",
        backgroundOrigin: "border-box", backgroundClip: "padding-box, border-box",
      }}>
        <EzMark size={17} /> EZ Agent
      </button>

      <Avatar src="../assets/avatars/05.jpg" size={34} style={{ marginLeft: 4 }} />
    </div>
  );
}

Object.assign(window, { TopNav });
