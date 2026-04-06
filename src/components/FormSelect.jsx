import { Field, FieldLabel, FieldDescription } from "./ui/field";
import {
  MultiSelect,
  MultiSelectContent,
  MultiSelectGroup,
  MultiSelectItem,
  MultiSelectTrigger,
  MultiSelectValue,
} from "@/components/ui/multi-select";
export default function FormSelect({
  onChange,
  options,
  placeholder = "Select…",
  label,
  className = "",
  descripton = "",
  name,
}) {
  return (
    <Field>
      <FieldLabel htmlFor={name}>{label}</FieldLabel>
      <MultiSelect onValuesChange={onChange}>
        <MultiSelectTrigger
          id={name}
          className={` border border-1 border-primary-gray focus:border-primary focus:ring focus:ring-4 focus:ring-primary/50   ${className}`}
        >
          <MultiSelectValue placeholder={placeholder} overflowBehavior="wrap" />
        </MultiSelectTrigger>
        <MultiSelectContent>
          <MultiSelectGroup>
            {options.map((opt) => (
              <MultiSelectItem key={opt.value} value={opt.value}>
                {opt.label}
              </MultiSelectItem>
            ))}
          </MultiSelectGroup>
        </MultiSelectContent>
      </MultiSelect>
      <FieldDescription>{descripton}</FieldDescription>
    </Field>
  );
}
