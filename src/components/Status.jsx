import { Alert, AlertTitle } from "@/components/ui/alert";
import {
  CheckCircle2Icon,
  InfoIcon,
  TriangleAlert,
  CircleAlert,
} from "lucide-react";

export default function Status({ variant = "info", title }) {
  const alertVariants = {
    info: "bg-blue-200 border-1 border-blue-700 text-blue-700",
    warning: "bg-amber-200 border-1 border-amber-900  text-amber-900",
    danger: "bg-red-300 border-1 border-red-900  text-red-900",
    success: "bg-green-200 border-1 border-green-800  text-green-800",
  };
  const alertIcons = {
    info: InfoIcon,
    warning: TriangleAlert,
    danger: CircleAlert,
    success: CheckCircle2Icon,
  };

  const Icon = alertIcons[variant];
  return (
    <div>
      <Alert
        className={`flex flex-row gap-2 w-full p-2 items-start  ${alertVariants[variant]}`}
      >
        <Icon className="size-6 shrink-0" />
        <AlertTitle className={"text-sm font-normal"}>{title}</AlertTitle>
      </Alert>
    </div>
  );
}

/**
 *    <div
      style={{
        border: `1px solid ${colors[tone]}`,
        background: "#f8fafc",
        color: colors[tone],
        padding: 8,
        borderRadius: 6,
      }}
    >
      {children}
    </div>
 */
