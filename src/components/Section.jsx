export default function Section({ title, children }) {
  return (
    <section style={{ padding: 12, border: "1px solid #eee", borderRadius: 8, marginTop: 12 }}>
      <h2 style={{ margin: 0, fontSize: 18 }}>{title}</h2>
      <div style={{ marginTop: 8 }}>{children}</div>
    </section>
  );
}
