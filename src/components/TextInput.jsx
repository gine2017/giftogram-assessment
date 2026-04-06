import { Field, FieldLabel, FieldDescription } from "./ui/field";
import { Input } from "./ui/input";

export default function TextInput({
  className = "",
  placeholder,
  label,
  name,
  onChange,
  required = false,
  requiredText = "",
}) {
  return (
    <Field>
      <FieldLabel htmlFor={name}>
        {required && <span className="text-destructive">*</span>}
        {label}
      </FieldLabel>
      <Input
        placeholder={placeholder}
        className={`border border-1 border-primary-gray focus:outline-2 focus:outline-violet-500 focus:outline-offset-2 ${className}`}
        onChange={onChange}
        required={required}
        id={name}
      />
      <FieldDescription>{requiredText}</FieldDescription>
    </Field>
  );
}
