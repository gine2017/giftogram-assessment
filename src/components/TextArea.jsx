import { Field, FieldLabel, FieldDescription } from "./ui/field";
import { Textarea } from "./ui/textarea";

export default function TextArea({
  className = "",
  placeholder,
  label,
  name,
  onChange,
  description = "",
}) {
  return (
    <Field>
      <FieldLabel htmlFor={name}>{label}</FieldLabel>
      <Textarea
        placeholder={placeholder}
        className={`border border-1 border-primary-gray ${className}`}
        onChange={onChange}
        id={name}
      />
      <FieldDescription>{description}</FieldDescription>
    </Field>
  );
}
