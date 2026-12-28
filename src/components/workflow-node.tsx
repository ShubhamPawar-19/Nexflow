"use client";

import { NodeToolbar, Position } from "@xyflow/react";
import { SettingsIcon, TrashIcon } from "lucide-react";
import type { ReactNode } from "react";
import { Button } from "./ui/button";

interface WorkflowNodeProps {
  children: ReactNode;
  showToolbar?: boolean;
  onDelete?: () => void;
  onSettings?: () => void;
  name?: string;
  description?: string;
}

export function WorkflowNode({
  children,
  showToolbar = true,
  onDelete,
  onSettings,
  name,
  description,
}: WorkflowNodeProps) {
  return (
    <>
      {showToolbar && (
        <NodeToolbar className="flex items-center gap-0.5 rounded-lg border bg-card p-0.5 shadow-sm">
          <Button
            size="icon-xs"
            variant="ghost"
            aria-label="Node settings"
            onClick={onSettings}
          >
            <SettingsIcon className="size-3.5" />
          </Button>
          <Button
            size="icon-xs"
            variant="ghost"
            aria-label="Delete node"
            className="hover:bg-destructive-muted hover:text-destructive"
            onClick={onDelete}
          >
            <TrashIcon className="size-3.5" />
          </Button>
        </NodeToolbar>
      )}
      {children}
      {name && (
        <NodeToolbar
          position={Position.Bottom}
          isVisible
          className="max-w-44 text-center"
        >
          <p className="text-xs font-medium text-foreground">{name}</p>
          {description && (
            <p className="truncate text-[11px] text-muted-foreground">
              {description}
            </p>
          )}
        </NodeToolbar>
      )}
    </>
  );
}
