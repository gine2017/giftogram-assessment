export default function Toggle({ id, checked, onChange, label, description }) {
  return (
    <div>
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <input id={id} type="checkbox" checked={checked} onChange={e => onChange(e.target.checked)} />
        <label htmlFor={id} style={{ fontWeight: 500 }}>{label}</label>
      </div>
      {description ? <div style={{ color: "#6b7280", fontSize: 12, marginTop: 4 }}>{description}</div> : null}
    </div>
  );
}
