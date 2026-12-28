"use client";

import React, { forwardRef, type ReactNode } from "react";
import {
  Handle,
  Position,
  type NodeProps,
} from "@xyflow/react";
import { BaseNode } from "./base-node";


export type PlaceholderNodeProps = Partial<NodeProps> & {
  children?: ReactNode;
  onClick?: () => void;
};

export const  PlaceholderNode = forwardRef<HTMLDivElement,PlaceholderNodeProps>(
  ({ children , onClick }, ref) => {
  
  return (
    <BaseNode
      className="h-auto w-auto cursor-pointer border-dashed border-border bg-card p-4 text-center text-muted-foreground shadow-none transition-colors hover:border-primary/50 hover:bg-accent/50 hover:text-foreground"
      onClick={onClick}
    >
      {children}
      <Handle
        type="target"
        style={{ visibility: "hidden" }}
        position={Position.Top}
        isConnectable={false}
      />
      <Handle
        type="source"
        style={{ visibility: "hidden" }}
        position={Position.Bottom}
        isConnectable={false}
      />
    </BaseNode>
  );
  },
);

PlaceholderNode.displayName = "placeholderNode";
