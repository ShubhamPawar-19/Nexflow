import type { ComponentProps } from "react";
import { Handle, type HandleProps } from "@xyflow/react";

import { cn } from "@/lib/utils";

export type BaseHandleProps = HandleProps;

export function BaseHandle({
  className,
  children,
  ...props
}: ComponentProps<typeof Handle>) {
  return (
    <Handle
      {...props}
      className={cn(
        "h-2.5 w-2.5 rounded-full border border-muted-foreground/50 bg-card transition-colors hover:border-primary hover:bg-primary/20",
        className,
      )}
    >
      {children}
    </Handle>
  );
}
