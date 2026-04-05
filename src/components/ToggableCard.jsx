import {
  Field,
  FieldContent,
  FieldDescription,
  FieldTitle,
} from "@/components/ui/field";
import { Switch } from "@/components/ui/switch";

export default function ToggableCard({
  title,
  description,
  className,
  onSwitch,
}) {
  return (
    <Field
      orientation="horizontal"
      className={`border border-1 border-primary-gray p-4 rounded-lg ${className}`}
    >
      <FieldContent>
        <FieldTitle className={"text-base"}>{title}</FieldTitle>
        <FieldDescription>{description}</FieldDescription>
      </FieldContent>
      <Switch id="switch-share" onCheckedChange={onSwitch} />
    </Field>
  );
}
