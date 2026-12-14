// Overview.jsx — sales one-pager for AI Interview (embedded, self-contained)

function Overview() {
  const ref = useRef(null);
  const [h, setH] = useState(2200);

  const fit = () => {
    try {
      const doc = ref.current && ref.current.contentDocument;
      if (doc && doc.body) setH(doc.body.scrollHeight + 4);
    } catch (e) { /* ignore */ }
  };

  useEffect(() => {
    // re-measure shortly after load (fonts/layout settle)
    const t = setTimeout(fit, 300);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="app-scroll nv-scroll" style={{ background: "#f7f8fa", padding: "28px 0 56px" }}>
      <div style={{ maxWidth: 980, margin: "0 auto", padding: "0 24px" }}>
        <div style={{
          background: "#fff", borderRadius: 16, border: "1px solid #e6e6e8",
          boxShadow: "0 4px 16px rgba(7,7,7,.06)", overflow: "hidden",
        }}>
          <iframe
            ref={ref}
            src="./onepager.html"
            title="AI Interview — hireEZ One-Pager"
            onLoad={fit}
            style={{ display: "block", width: "100%", height: h, border: "none" }}
          />
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { Overview });
