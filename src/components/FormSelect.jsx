import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { Field, FieldError, FieldLabel } from "./ui/field";

export default function FormSelect({
  id,
  value,
  onChange,
  options,
  placeholder = "Select…",
  label,
  className,
}) {
  return (
    <Field>
      <FieldLabel>{label}</FieldLabel>
      <Select onChange={onChange}>
        <SelectTrigger
          className={`border border-1 border-primary-gray ${className}`}
        >
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            {options.map((opt) => (
              <SelectItem value={opt.value}>{opt?.label}</SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
    </Field>
  );
}

/**
 *   <select
      id={id}
      multiple={multiple}
      value={value}
      onChange={(e) => {
        if (!multiple) return onChange(e.target.value);
        const selected = Array.from(e.target.selectedOptions).map(
          (o) => o.value,
        );
        onChange(selected);
      }}
      style={{ width: "100%", padding: 8 }}
    >
      {!multiple && <option value="">{placeholder}</option>}
      {options.map((opt) => (
        <option key={opt.value} value={opt.value}>
          {opt.label}
        </option>
      ))}
    </select>
 */
