export default function Subsection({ title, children }) {
  return (
    <fieldset style={{ border: 0, padding: 0, margin: 0 }}>
      <legend style={{ fontWeight: 600, marginTop: 12 }}>{title}</legend>
      <div style={{ marginTop: 8 }}>{children}</div>
    </fieldset>
  );
}
