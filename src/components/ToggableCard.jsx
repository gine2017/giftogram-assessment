import {
  Field,
  FieldContent,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldTitle,
} from "@/components/ui/field";
import { Switch } from "@/components/ui/switch";

export default function ToggableCard({ title, description, className }) {
  return (
    <Field
      orientation="horizontal"
      className={`border border-1 border-primary-gray p-4 rounded-lg ${className}`}
    >
      <FieldContent>
        <FieldTitle>{title}</FieldTitle>
        <FieldDescription>{description}</FieldDescription>
      </FieldContent>
      <Switch id="switch-share" />
    </Field>
  );
}
