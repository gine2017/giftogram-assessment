import { Field, FieldLabel, FieldDescription } from "./ui/field";
import { MultiSelect } from "./ui/multi-select";

export default function FormSelect({
  onChange,
  options,
  placeholder = "Select…",
  label,
  className,
  defaultValues,
  descripton = "",
}) {
  return (
    <Field>
      <FieldLabel>{label}</FieldLabel>
      <MultiSelect
        options={options}
        placeholder={placeholder}
        responsive
        className={` border border-1 border-primary-gray ${className}`}
        onValueChange={onChange}
        defaultValue={defaultValues}
      />
      <FieldDescription>{descripton}</FieldDescription>
    </Field>
  );
}
