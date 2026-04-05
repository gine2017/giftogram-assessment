import { Field, FieldError, FieldLabel } from "./ui/field";
import { Input } from "./ui/input";

export default function TextInput({
  className = "",
  placeholder,
  label,
  name,
  onChange,
}) {
  return (
    <Field>
      <FieldLabel htmlFor={name}>{label}</FieldLabel>
      <Input
        placeholder={placeholder}
        className={`border border-1 border-primary-gray ${className}`}
        onChange={onChange}
      />
    </Field>
  );
}
