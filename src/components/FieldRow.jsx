export default function FieldRow({ label, htmlFor, children, help }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "160px 1fr", gap: 12, alignItems: "start", marginTop: 10 }}>
      <label htmlFor={htmlFor} style={{ paddingTop: 8 }}>{label}</label>
      <div>
        {children}
        {help ? <div style={{ color: "#6b7280", fontSize: 12, marginTop: 4 }}>{help}</div> : null}
      </div>
    </div>
  );
}
