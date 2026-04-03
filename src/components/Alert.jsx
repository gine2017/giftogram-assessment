export default function Alert({ tone = "info", children }) {
  const colors = { info: "#0369a1", warn: "#b45309", danger: "#991b1b" };
  return (
    <div style={{ border: `1px solid ${colors[tone]}`, background: "#f8fafc", color: colors[tone], padding: 8, borderRadius: 6 }}>
      {children}
    </div>
  );
}
