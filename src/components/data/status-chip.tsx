import {
  CircleAlertIcon,
  CircleCheckIcon,
  ClockIcon,
  InfinityIcon,
  ListChecksIcon,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { type CellStatus, STATUS_LABELS } from "@/lib/matrix";

export const CELL_STYLE = {
  ok: { variant: "success", icon: CircleCheckIcon },
  "due-soon": { variant: "warning", icon: ClockIcon },
  expired: { variant: "destructive", icon: CircleAlertIcon },
  "no-expiry": { variant: "secondary", icon: InfinityIcon },
  completed: { variant: "secondary", icon: ListChecksIcon },
} as const;

/** A matrix status as colour, icon and words. */
export function CellStatusChip({ status, label }: { status: CellStatus; label?: string }) {
  const { variant, icon: Icon } = CELL_STYLE[status];
  return (
    <Badge variant={variant}>
      <Icon data-icon="inline-start" aria-hidden="true" />
      {label ?? STATUS_LABELS[status]}
    </Badge>
  );
}
