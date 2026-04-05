import { Field, FieldError, FieldLabel } from "./ui/field";
import { Textarea } from "./ui/textarea";

export default function TextArea({
  className = "",
  placeholder,
  label,
  name,
  onChange,
}) {
  return (
    <Field>
      <FieldLabel htmlFor={name}>{label}</FieldLabel>
      <Textarea
        placeholder={placeholder}
        className={`border border-1 border-primary-gray ${className}`}
        onChange={onChange}
      />
    </Field>
  );
}
