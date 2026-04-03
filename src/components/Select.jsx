export default function Select({ id, value, onChange, options, placeholder = "Select…", multiple = false }) {
  return (
    <select
      id={id}
      multiple={multiple}
      value={value}
      onChange={e => {
        if (!multiple) return onChange(e.target.value);
        const selected = Array.from(e.target.selectedOptions).map(o => o.value);
        onChange(selected);
      }}
      style={{ width: "100%", padding: 8 }}
    >
      {!multiple && <option value="">{placeholder}</option>}
      {options.map(opt => (
        <option key={opt.value} value={opt.value}>{opt.label}</option>
      ))}
    </select>
  );
}
