// Primitives.jsx — Nova atoms for the interview-pipeline prototype
const { useState, useEffect, useRef } = React;

/* Lucide icon — refreshes after mount */
function Icon({ name, size = 16, color, style, strokeWidth }) {
  return <i data-lucide={name} style={{ width: size, height: size, color, strokeWidth, flex: "none", ...style }} />;
}

/* EZ agent gradient diamond mark (matches assets/ez-agent.svg) */
function EzMark({ size = 16, style }) {
  const gid = "ezg" + size;
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" style={{ flex: "none", display: "block", ...style }}>
      <path d="M17.6904 19.4189C18.6239 20.3524 18.6238 21.8663 17.6904 22.7998C16.7569 23.7333 15.2431 23.7333 14.3096 22.7998C13.3762 21.8663 13.3761 20.3524 14.3096 19.4189L16 17.7285L17.6904 19.4189ZM9.2002 14.3096C10.1337 13.3762 11.6476 13.3761 12.5811 14.3096L14.2715 16L12.5811 17.6904C11.6476 18.6239 10.1337 18.6238 9.2002 17.6904C8.26668 16.7569 8.26668 15.2431 9.2002 14.3096ZM19.4189 14.3096C20.3524 13.3761 21.8663 13.3762 22.7998 14.3096C23.7333 15.2431 23.7333 16.7569 22.7998 17.6904C21.8663 18.6238 20.3524 18.6239 19.4189 17.6904L17.7285 16L19.4189 14.3096ZM14.3096 9.2002C15.2431 8.26668 16.7569 8.26668 17.6904 9.2002C18.6238 10.1337 18.6239 11.6476 17.6904 12.5811L16 14.2715L14.3096 12.5811C13.3761 11.6476 13.3762 10.1337 14.3096 9.2002Z" fill={`url(#${gid})`} />
      <defs>
        <linearGradient id={gid} x1="22.28" y1="19.62" x2="8" y2="19.62" gradientUnits="userSpaceOnUse">
          <stop stopColor="#2764FC" /><stop offset="1" stopColor="#43C1EB" />
        </linearGradient>
      </defs>
    </svg>
  );
}

/* Spinning agentic mark for "working" states */
function EzWorking({ size = 16 }) {
  return <span style={{ display: "inline-flex", animation: "nvSpin 3.2s linear infinite", transformOrigin: "center" }}><EzMark size={size} /></span>;
}

function Button({ variant = "primary", size = "md", icon, iconRight, children, onClick, disabled, style, ezIcon }) {
  const [hover, setHover] = useState(false);
  const base = {
    fontFamily: "inherit", fontWeight: 600, cursor: disabled ? "not-allowed" : "pointer",
    display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 7,
    border: "1px solid transparent", whiteSpace: "nowrap",
    transition: "background-color 130ms ease, color 130ms ease, border-color 130ms ease, filter 130ms ease",
  };
  const sizes = {
    sm: { fontSize: 12, padding: "0 10px", borderRadius: 4, height: 26 },
    md: { fontSize: 13, padding: "0 14px", borderRadius: 6, height: 34 },
    lg: { fontSize: 14, padding: "0 18px", borderRadius: 8, height: 42 },
  };
  const variants = {
    primary: { background: hover ? "#074380" : "#0071c5", color: "#fff", borderColor: "transparent" },
    secondary: { background: hover ? "#f5faff" : "#fff", color: "#0071c5", borderColor: "#0071c5" },
    tertiary: { background: hover ? "#f2f3f5" : "transparent", color: "#0071c5", borderColor: "transparent" },
    neutral: { background: hover ? "#f2f3f5" : "#fff", color: "#3c4043", borderColor: "#d7d7d9" },
    ghost: { background: hover ? "#f2f3f5" : "transparent", color: "#3c4043", borderColor: "transparent" },
    ai: { background: "linear-gradient(90deg,#2764FC 0%,#1f7df2 100%)", color: "#fff", borderColor: "transparent", filter: hover ? "brightness(1.07)" : "none" },
  };
  const disabledStyle = disabled ? { background: "#f2f3f5", color: "#b1b2b5", borderColor: "#e6e6e8", filter: "none" } : {};
  return (
    <button
      onClick={disabled ? undefined : onClick}
      onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      style={{ ...base, ...sizes[size], ...variants[variant], ...disabledStyle, ...style }}
    >
      {ezIcon ? <EzMark size={size === "lg" ? 18 : 16} /> : icon ? <Icon name={icon} size={size === "sm" ? 14 : 16} /> : null}
      {children}
      {iconRight ? <Icon name={iconRight} size={size === "sm" ? 14 : 16} /> : null}
    </button>
  );
}

function IconBtn({ icon, onClick, size = 32, title, active, style, color }) {
  const [hover, setHover] = useState(false);
  return (
    <button onClick={onClick} title={title}
      onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      style={{
        width: size, height: size, border: "none", borderRadius: 8, cursor: "pointer",
        background: active ? "#e2f0ff" : hover ? "#f2f3f5" : "transparent",
        color: active ? "#0071c5" : (color || "#3c4043"),
        display: "inline-flex", alignItems: "center", justifyContent: "center",
        transition: "background 120ms ease", ...style,
      }}>
      <Icon name={icon} size={Math.round(size * 0.56)} />
    </button>
  );
}

const TAG_TONES = {
  neutral: { bg: "#f2f3f5", fg: "#3c4043", dot: "#737478" },
  info:    { bg: "#e2f0ff", fg: "#074380", dot: "#0071c5" },
  success: { bg: "#e3fcef", fg: "#1a6b49", dot: "#36b37e" },
  warning: { bg: "#fff4dc", fg: "#8a5c00", dot: "#cb8601" },
  error:   { bg: "#fdecea", fg: "#af3421", dot: "#e85741" },
  brand:   { bg: "#fff4dc", fg: "#8a5c00", dot: "#ffc021" },
  purple:  { bg: "#efe9ff", fg: "#5b3bc4", dot: "#6f4ff0" },
};
function Tag({ tone = "neutral", children, dot, size = "md", style }) {
  const t = TAG_TONES[tone];
  const sz = size === "sm" ? { fontSize: 11, padding: "1px 7px" } : { fontSize: 12.5, padding: "3px 9px" };
  return (
    <span style={{
      background: t.bg, color: t.fg, fontWeight: 600, borderRadius: 5, lineHeight: "16px",
      display: "inline-flex", alignItems: "center", gap: 6, whiteSpace: "nowrap", ...sz, ...style,
    }}>
      {dot ? <span style={{ width: 6, height: 6, borderRadius: 99, background: t.dot, flex: "none" }} /> : null}
      {children}
    </span>
  );
}

function Avatar({ src, initials, size = 32, tone = "info", restricted }) {
  const tones = {
    info: { bg: "#e2f0ff", fg: "#074380" }, success: { bg: "#e3fcef", fg: "#1a6b49" },
    warning: { bg: "#fff4dc", fg: "#8a5c00" }, neutral: { bg: "#eceef1", fg: "#737478" },
  };
  const t = tones[tone] || tones.info;
  if (restricted || (!src && !initials)) {
    return (
      <span style={{ width: size, height: size, borderRadius: "50%", background: "#e7e9ec", color: "#b1b2b5",
        display: "inline-flex", alignItems: "center", justifyContent: "center", flex: "none", border: "1px solid #e0e2e6" }}>
        <Icon name="user" size={Math.round(size * 0.5)} />
      </span>
    );
  }
  return (
    <span style={{
      width: size, height: size, borderRadius: "50%", display: "inline-flex", alignItems: "center", justifyContent: "center",
      flex: "none", border: "1px solid #e6e6e8", fontWeight: 700, color: t.fg, overflow: "hidden",
      fontSize: size <= 24 ? 9 : size <= 36 ? 12 : 15,
      background: src ? `center/cover no-repeat url(${src})` : t.bg,
    }}>{src ? null : initials}</span>
  );
}

function Checkbox({ checked, onChange, indeterminate, style }) {
  return (
    <span onClick={(e) => { e.stopPropagation(); onChange && onChange(!checked); }}
      style={{
        width: 16, height: 16, borderRadius: 4,
        border: `1.5px solid ${checked || indeterminate ? "#0071c5" : "#b1b2b5"}`,
        background: checked || indeterminate ? "#0071c5" : "#fff",
        display: "inline-flex", alignItems: "center", justifyContent: "center", cursor: "pointer", flex: "none", ...style,
      }}>
      {indeterminate ? <span style={{ width: 8, height: 2, background: "#fff", borderRadius: 1 }} />
        : checked ? <Icon name="check" size={12} color="#fff" strokeWidth={3} /> : null}
    </span>
  );
}

/* iOS-style toggle */
function Toggle({ on, onChange, disabled }) {
  return (
    <button disabled={disabled} onClick={() => { if (!disabled) onChange(!on); }} style={{
      width: 44, height: 24, borderRadius: 99, border: "none", cursor: disabled ? "not-allowed" : "pointer", padding: 2,
      background: on ? "#0071c5" : "#c7c9cd", position: "relative", transition: "background 160ms ease", flex: "none",
      display: "flex", alignItems: "center", opacity: disabled ? 0.45 : 1,
    }}>
      <span style={{ position: "absolute", left: on ? 8 : "auto", right: on ? "auto" : 24, fontSize: 10, fontWeight: 700, color: on ? "#fff" : "transparent" }}>{on ? "On" : ""}</span>
      <span style={{ width: 20, height: 20, borderRadius: 99, background: "#fff", boxShadow: "0 1px 3px rgba(0,0,0,.25)",
        transform: on ? "translateX(20px)" : "translateX(0)", transition: "transform 160ms ease" }} />
    </button>
  );
}

function Dot({ color = "#737478", size = 6 }) {
  return <span style={{ width: size, height: size, borderRadius: 99, background: color, display: "inline-block", flex: "none" }} />;
}

/* Brand social glyphs (lucide dropped these) */
function Social({ name, size = 15 }) {
  const c = "#3c4043";
  if (name === "linkedin") return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={c} style={{ flex: "none" }}><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.55V9h3.57v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.22.79 24 1.77 24h20.45C23.2 24 24 23.22 24 22.27V1.73C24 .77 23.2 0 22.22 0z" /></svg>
  );
  if (name === "facebook") return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={c} style={{ flex: "none" }}><path d="M24 12.07C24 5.4 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.44H7.08v-3.49h3.05V9.41c0-3.02 1.79-4.69 4.53-4.69 1.31 0 2.68.24 2.68.24v2.97h-1.51c-1.49 0-1.96.93-1.96 1.89v2.25h3.33l-.53 3.49h-2.8V24C19.61 23.1 24 18.1 24 12.07z" /></svg>
  );
  // twitter / x
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={c} style={{ flex: "none" }}><path d="M18.9 1.15h3.68l-8.04 9.19L24 22.85h-7.41l-5.8-7.58-6.64 7.58H.46l8.6-9.83L0 1.15h7.6l5.24 6.93 6.06-6.93zm-1.29 19.5h2.04L6.48 3.24H4.29L17.61 20.65z" /></svg>
  );
}

Object.assign(window, { Icon, EzMark, EzWorking, Button, IconBtn, Tag, TAG_TONES, Avatar, Checkbox, Toggle, Dot, Social });
