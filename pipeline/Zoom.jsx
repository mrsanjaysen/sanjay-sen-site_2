// Zoom.jsx — Step 3: live interview with an AI transcription notice (no notetaker bot)

function ZoomTile({ src, name, label, speaking, you }) {
  return (
    <div style={{
      position: "relative", flex: 1, minWidth: 0, height: "100%", borderRadius: 12, overflow: "hidden", background: "#202124",
      border: speaking ? "3px solid #35de7b" : "3px solid #2a2a2e",
      backgroundImage: `url(${src})`, backgroundSize: "cover", backgroundPosition: "center top",
    }}>
      <div style={{ position: "absolute", left: 12, bottom: 12, display: "flex", alignItems: "center", gap: 7,
        background: "rgba(0,0,0,.55)", color: "#fff", fontSize: 14, fontWeight: 600, padding: "5px 11px", borderRadius: 7 }}>
        <EzMark size={15} />
        {speaking && <Icon name="mic" size={14} color="#35de7b" />}
        {name}{you ? <span style={{ color: "rgba(255,255,255,.6)", fontWeight: 500 }}> (you)</span> : null}
      </div>
    </div>
  );
}

function RoomTile() {
  return (
    <div style={{
      position: "relative", flex: 1, minWidth: 0, height: "100%", borderRadius: 12, overflow: "hidden",
      background: "#202124", border: "3px solid #35de7b",
    }}>
      <image-slot
        id="zoom-room-inperson"
        fit="cover"
        placeholder="Drop the interview-room photo"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", display: "block" }}
      ></image-slot>
      <div style={{ position: "absolute", left: 12, bottom: 12, display: "flex", alignItems: "center", gap: 7,
        background: "rgba(0,0,0,.55)", color: "#fff", fontSize: 14, fontWeight: 600, padding: "5px 11px", borderRadius: 7, pointerEvents: "none" }}>
        <EzMark size={15} />
        <Icon name="mic" size={14} color="#35de7b" />
        Sanjay Sen + Alexis Steed <span style={{ color: "rgba(255,255,255,.6)", fontWeight: 500 }}>· Conference room</span>
      </div>
    </div>
  );
}

function VideoTile({ id, name, label, speaking, you, placeholder, src }) {
  return (
    <div style={{
      position: "relative", flex: 1, minWidth: 0, height: "100%", borderRadius: 12, overflow: "hidden",
      background: "#202124", border: speaking ? "3px solid #35de7b" : "3px solid #2a2a2e",
    }}>
      <image-slot
        id={id}
        src={src}
        fit="cover"
        placeholder={placeholder || "Drop a video frame"}
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", display: "block" }}
      ></image-slot>
      <div style={{ position: "absolute", left: 12, bottom: 12, display: "flex", alignItems: "center", gap: 7,
        background: "rgba(0,0,0,.55)", color: "#fff", fontSize: 14, fontWeight: 600, padding: "5px 11px", borderRadius: 7, pointerEvents: "none" }}>
        <EzMark size={15} />
        {speaking && <Icon name="mic" size={14} color="#35de7b" />}
        {name}{you ? <span style={{ color: "rgba(255,255,255,.6)", fontWeight: 500 }}> (you)</span> : null}
      </div>
    </div>
  );
}

function EzNotetakerTile() {
  return (
    <div style={{
      position: "relative", flex: 1, minWidth: 0, height: "100%", borderRadius: 12, overflow: "hidden",
      background: "#0a0a0c", border: "3px solid #2a2a2e",
      display: "flex", alignItems: "center", justifyContent: "center",
    }}>
      {/* radial glow */}
      <div style={{
        position: "absolute", left: "50%", top: "54%", transform: "translate(-50%,-50%)",
        width: "82%", height: "70%",
        background: "radial-gradient(ellipse at center, rgba(255,192,33,.34) 0%, rgba(255,192,33,.12) 38%, rgba(10,10,12,0) 72%)",
        pointerEvents: "none",
      }} />

      {/* brand wordmark */}
      <div style={{
        position: "absolute", top: 14, left: "50%", transform: "translateX(-50%)",
        display: "inline-flex", alignItems: "center", background: "#fff",
        padding: "6px 12px", borderRadius: 8, boxShadow: "0 2px 8px rgba(0,0,0,.25)",
      }}>
        <img src="../assets/hireez-wordmark.png" alt="hireEZ" height={18} style={{ display: "block", height: 18, width: "auto" }} />
      </div>

      {/* center wordmark */}
      <div style={{ position: "relative", display: "inline-flex", alignItems: "center", gap: 12, color: "#fff" }}>
        <span style={{ fontSize: 30, fontWeight: 600, letterSpacing: "-.5px" }}>EZ Notetaker</span>
      </div>

      {/* name label */}
      <div style={{ position: "absolute", left: 12, bottom: 12, display: "flex", alignItems: "center", gap: 7,
        background: "rgba(0,0,0,.55)", color: "#fff", fontSize: 14, fontWeight: 600, padding: "5px 11px", borderRadius: 7 }}>
        <span style={{ width: 7, height: 7, borderRadius: 99, background: "#ff4d4f", display: "inline-block", animation: "nvPulseDot 1.4s ease-in-out infinite" }} />
        EZ Notetaker
      </div>
    </div>
  );
}


function ZoomBtn({ icon, label, danger, active, on, onClick }) {
  return (
    <div onClick={onClick} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 5, cursor: "pointer", minWidth: 56 }}>
      <div style={{ width: 24, height: 24, display: "flex", alignItems: "center", justifyContent: "center", color: danger ? "#fff" : "#fff" }}>
        <Icon name={icon} size={21} color={active ? "#f04438" : (on ? "#4a9eff" : "#fff")} />
      </div>
      <span style={{ fontSize: 11.5, color: danger ? "#ff8a80" : (on ? "#7db8ff" : "rgba(255,255,255,.82)"), fontWeight: 500, display: "flex", alignItems: "center", gap: 3 }}>{label}</span>
    </div>
  );
}

function ParticipantRow({ src, ezLogo, name, host, you, muted, canRemove, onRemove }) {
  const [menu, setMenu] = useState(false);
  return (
    <div
      onMouseLeave={() => setMenu(false)}
      style={{ position: "relative", display: "flex", alignItems: "center", gap: 10, padding: "7px 14px" }}>
      {ezLogo ? (
        <div style={{ width: 30, height: 30, borderRadius: 99, flex: "none", background: "#0a0a0c", display: "flex", alignItems: "center", justifyContent: "center" }}><EzMark size={18} /></div>
      ) : (
        <div style={{ width: 30, height: 30, borderRadius: 99, flex: "none", backgroundImage: `url(${src})`, backgroundSize: "cover", backgroundPosition: "center top" }} />
      )}
      <span style={{ flex: 1, minWidth: 0, color: "#fff", fontSize: 13.5, fontWeight: 500, lineHeight: 1.3 }}>
        {name}{(host || you) ? <span style={{ color: "rgba(255,255,255,.55)", fontWeight: 400 }}> ({[host && "Host", you && "me"].filter(Boolean).join(", ")})</span> : null}
      </span>
      <Icon name={muted ? "mic-off" : "mic"} size={15} color={muted ? "#ff6b6b" : "rgba(255,255,255,.6)"} />
      <Icon name="video" size={15} color="rgba(255,255,255,.6)" />
      {canRemove && (
        <div onClick={() => setMenu((v) => !v)} style={{ width: 24, height: 24, flex: "none", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", borderRadius: 6, background: menu ? "rgba(255,255,255,.10)" : "transparent" }}>
          <Icon name="more-horizontal" size={16} color="#fff" />
        </div>
      )}
      {menu && canRemove && (
        <div style={{ position: "absolute", top: 38, right: 10, zIndex: 10, minWidth: 170, background: "#2a2a2e", border: "1px solid rgba(255,255,255,.10)", borderRadius: 8, padding: 4, boxShadow: "0 12px 32px rgba(0,0,0,.45)" }}>
          <div
            onClick={() => { setMenu(false); if (onRemove) onRemove(); }}
            style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 10px", borderRadius: 6, cursor: "pointer", color: "#ff6b6b", fontSize: 13, fontWeight: 500 }}
            onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(255,255,255,.06)"; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; }}>
            <Icon name="user-x" size={15} color="#ff6b6b" /> Remove from meeting
          </div>
        </div>
      )}
    </div>
  );
}

const INITIAL_PARTICIPANTS = [
  { id: "sanjay", src: "../assets/avatars/02.jpg", name: "Sanjay Sen (he/him)", host: true, you: true },
  { id: "alexis", src: "../assets/avatars/01.jpg", name: "Alexis Steed" },
  { id: "notetaker", ezLogo: true, name: "EZ Notetaker", muted: true },
];

function ParticipantsPanel({ onClose }) {
  const [people, setPeople] = useState(INITIAL_PARTICIPANTS);
  const remove = (id) => setPeople((p) => p.filter((x) => x.id !== id));
  return (
    <div style={{ flex: "none", width: 300, alignSelf: "stretch", display: "flex", flexDirection: "column", background: "#1c1c1f", borderRadius: 12, overflow: "hidden", border: "1px solid rgba(255,255,255,.08)" }}>
      <div style={{ flex: "none", display: "flex", alignItems: "center", height: 44, padding: "0 8px 0 16px", borderBottom: "1px solid rgba(255,255,255,.08)" }}>
        <span style={{ color: "#fff", fontSize: 14, fontWeight: 700 }}>Participants ({people.length})</span>
        <div style={{ flex: 1 }} />
        <div onClick={onClose} style={{ width: 28, height: 28, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", borderRadius: 6 }}>
          <Icon name="x" size={16} color="rgba(255,255,255,.7)" />
        </div>
      </div>
      <div style={{ flex: 1, minHeight: 0, overflowY: "auto", padding: "6px 0" }}>
        {people.map((p) => (
          <ParticipantRow key={p.id} {...p} canRemove={!p.you} onRemove={() => remove(p.id)} />
        ))}
      </div>
      <div style={{ flex: "none", display: "flex", gap: 10, padding: 14, borderTop: "1px solid rgba(255,255,255,.08)" }}>
        <button style={{ flex: 1, border: "none", cursor: "pointer", fontFamily: "inherit", background: "rgba(255,255,255,.10)", color: "#fff", fontSize: 13, fontWeight: 600, padding: "8px 0", borderRadius: 8 }}>Invite</button>
        <button style={{ flex: 1, border: "none", cursor: "pointer", fontFamily: "inherit", background: "rgba(255,255,255,.10)", color: "#fff", fontSize: 13, fontWeight: 600, padding: "8px 0", borderRadius: 8 }}>Mute all</button>
      </div>
    </div>
  );
}

function Zoom() {
  const [t, setT] = useState(722); // seconds elapsed
  const [showParticipants, setShowParticipants] = useState(false);
  useEffect(() => { const id = setInterval(() => setT((x) => x + 1), 1000); return () => clearInterval(id); }, []);
  const mm = String(Math.floor(t / 60)).padStart(2, "0"), ss = String(t % 60).padStart(2, "0");

  return (
    <div style={{ flex: 1, minHeight: 0, display: "flex", flexDirection: "column", background: "#0b0b0d" }}>
      {/* zoom top bar */}
      <div style={{ display: "flex", alignItems: "center", height: 46, padding: "0 18px", color: "rgba(255,255,255,.85)", flex: "none", background: "#1c1c1f" }}>
        <span style={{ display: "inline-flex", alignItems: "center", gap: 8, fontSize: 13.5 }}>
          <Icon name="shield" size={15} color="#7ed3a0" /> Enterprise Account Manager · Further round
        </span>
        <div style={{ flex: 1 }} />
        <span style={{ display: "inline-flex", alignItems: "center", gap: 14, fontSize: 13 }}>
          <span style={{ display: "inline-flex", alignItems: "center", gap: 6, color: "#ff6b6b" }}><span style={{ width: 8, height: 8, borderRadius: 99, background: "#ff4d4f", display: "inline-block" }} /> REC {mm}:{ss}</span>
          <Icon name="grid-2x2" size={16} /> <span>View</span>
        </span>
      </div>

      {/* tiles */}
      <div style={{ flex: 1, minHeight: 0, padding: 18, display: "flex", gap: 14, maxWidth: 1180, width: "100%", margin: "0 auto" }}>
        <div style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column", gap: 14 }}>
          <div style={{ flex: 1, minHeight: 0, display: "flex", gap: 14 }}>
            <VideoTile id="zoom-cam-alexis" name="Alexis Steed" speaking={false} src="../assets/avatars/01.jpg" placeholder="Drop Alexis's video frame" />
            <VideoTile id="zoom-cam-sanjay" name="Sanjay Sen (he/him)" speaking={true} you src="../assets/avatars/02.jpg" placeholder="Drop Sanjay's video frame" />
          </div>
          <div style={{ flex: 1, minHeight: 0, display: "flex", gap: 14 }}>
            <div style={{ flex: 0.5, minWidth: 0 }} />
            <EzNotetakerTile />
            <div style={{ flex: 0.5, minWidth: 0 }} />
          </div>
        </div>
        {showParticipants && <ParticipantsPanel onClose={() => setShowParticipants(false)} />}
      </div>

      {/* zoom toolbar */}
      <div style={{ flex: "none", display: "flex", alignItems: "center", justifyContent: "center", gap: 22, height: 76, background: "#1c1c1f", padding: "0 24px" }}>
        <ZoomBtn icon="mic" label="Mute" />
        <ZoomBtn icon="video" label="Stop Video" />
        <ZoomBtn icon="users" label="Participants" on={showParticipants} onClick={() => setShowParticipants((v) => !v)} />
        <ZoomBtn icon="message-square" label="Chat" />
        <ZoomBtn icon="screen-share" label="Share" />
        <ZoomBtn icon="circle-dot" label="Recording" active />
        <ZoomBtn icon="smile" label="Reactions" />
        <div style={{ width: 1, height: 36, background: "rgba(255,255,255,.14)", margin: "0 6px" }} />
        <button style={{ display: "inline-flex", alignItems: "center", gap: 8, border: "none", cursor: "pointer", fontFamily: "inherit", background: "#f04438", color: "#fff", fontSize: 14, fontWeight: 700, padding: "10px 20px", borderRadius: 8 }}>
          <Icon name="phone-off" size={16} /> Leave
        </button>
      </div>
    </div>
  );
}

Object.assign(window, { Zoom });
