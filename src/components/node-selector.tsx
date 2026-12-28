"use client";

import { createId } from "@paralleldrive/cuid2";
import { useReactFlow } from "@xyflow/react";
import { GitBranchIcon, GlobeIcon, MousePointerIcon } from "lucide-react";
import type React from "react";
import { useCallback } from "react";
import { toast } from "sonner";
import { NodeType } from "@/generated/prisma/enums";
import { Separator } from "./ui/separator";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "./ui/sheet";

export type NodeTypeOption = {
  type: NodeType;
  label: string;
  description: string;
  icon: React.ComponentType<{ className?: string }> | string;
};

const monochromeLogos = new Set(["/logos/openai.svg", "/logos/webhook.svg"]);

const triggerNode: NodeTypeOption[] = [
  {
    type: NodeType.MANUAL_TRIGGER,
    label: "Trigger manually",
    description:
      "Runs the flow on clicking button. Good for getting started quickly",
    icon: MousePointerIcon,
  },
  {
    type: NodeType.GOOGLE_FORM_TRIGGER,
    label: "Google Form",
    description: "Runs the flow when a Google Form is submitted",
    icon: "/logos/googleform.svg",
  },
  {
    type: NodeType.STRIPE_TRIGGER,
    label: "Stripe",
    description: "Runs the flow when a Stripe event is captured",
    icon: "/logos/stripe.svg",
  },
  {
    type: NodeType.WHATSAPP_TRIGGER,
    label: "WhatsApp",
    description: "Runs the flow when a WhatsApp message is received",
    icon: "/logos/whatsapp.svg",
  },
  {
    type: NodeType.GMAIL_TRIGGER,
    label: "Gmail",
    description: "Runs the flow when a new email arrives",
    icon: "/logos/gmail.svg",
  },
  {
    type: NodeType.WEBHOOK_TRIGGER,
    label: "Webhook",
    description: "Runs the flow when an HTTP request is received",
    icon: "/logos/webhook.svg",
  },
];

const executionNode: NodeTypeOption[] = [
  {
    type: NodeType.HTTP_REQUEST,
    label: "HTTP Request",
    description: "Makes an HTTP request",
    icon: GlobeIcon,
  },
  {
    type: NodeType.GEMINI,
    label: "Gemini",
    description: "Use Google Gemini to generate text",
    icon: "/logos/gemini.svg",
  },
  {
    type: NodeType.OPENAI,
    label: "OpenAI",
    description: "Use OpenAI to generate text",
    icon: "/logos/openai.svg",
  },
  {
    type: NodeType.ANTHROPIC,
    label: "Anthropic",
    description: "Use Anthropic to generate text",
    icon: "/logos/anthropic.svg",
  },
  {
    type: NodeType.DISCORD,
    label: "Discord",
    description: "Send a message to Discord",
    icon: "/logos/discord.svg",
  },
  {
    type: NodeType.SLACK,
    label: "Slack",
    description: "Send a message to Slack",
    icon: "/logos/slack.svg",
  },
  {
    type: NodeType.WHATSAPP,
    label: "WhatsApp",
    description: "Send a WhatsApp message",
    icon: "/logos/whatsapp.svg",
  },
  {
    type: NodeType.GMAIL,
    label: "Gmail",
    description: "Send an email using Gmail",
    icon: "/logos/gmail.svg",
  },
  {
    type: NodeType.IF_ELSE,
    label: "If / Else",
    description: "Run different paths based on a condition",
    icon: GitBranchIcon,
  },
];

interface NodeSelectorProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  children: React.ReactNode;
}

function NodeOptionRow({
  nodeType,
  onSelect,
}: {
  nodeType: NodeTypeOption;
  onSelect: (selection: NodeTypeOption) => void;
}) {
  const Icon = nodeType.icon;

  return (
    <button
      type="button"
      className="flex w-full items-center gap-3.5 rounded-none border-l-2 border-transparent px-4 py-3 text-left transition-colors hover:border-primary hover:bg-accent/60 focus-visible:border-primary focus-visible:bg-accent/60 focus-visible:outline-none"
      onClick={() => onSelect(nodeType)}
    >
      <span className="flex size-9 shrink-0 items-center justify-center rounded-lg border bg-muted/40">
        {typeof Icon === "string" ? (
          // biome-ignore lint/performance/noImgElement: icon paths are static local SVGs
          <img
            src={Icon}
            alt={nodeType.label}
            className={
              monochromeLogos.has(Icon)
                ? "size-5 object-contain dark:invert"
                : "size-5 object-contain"
            }
          />
        ) : (
          <Icon className="size-4.5 text-muted-foreground" />
        )}
      </span>
      <div className="flex min-w-0 flex-col items-start text-left">
        <span className="text-sm font-medium text-foreground">
          {nodeType.label}
        </span>
        <span className="text-xs text-muted-foreground">
          {nodeType.description}
        </span>
      </div>
    </button>
  );
}

export function NodeSelector({
  open,
  onOpenChange,
  children,
}: NodeSelectorProps) {
  const { setNodes, getNodes, screenToFlowPosition } = useReactFlow();

  const handleNodeSelect = useCallback(
    (selection: NodeTypeOption) => {
      // check if trying to add a manual trigger when one already exists
      if (selection.type === NodeType.MANUAL_TRIGGER) {
        const nodes = getNodes();
        const hasManualTrigger = nodes.some(
          (node) => node.type === NodeType.MANUAL_TRIGGER,
        );

        if (hasManualTrigger) {
          toast.error("Only one manual trigger is allowed per workflow");
          return;
        }
      }

      setNodes((nodes) => {
        const hasInitialTrigger = nodes.some(
          (node) => node.type === NodeType.INITIAL,
        );

        const centerX = window.innerWidth / 2;
        const centerY = window.innerHeight / 2;

        const flowPosition = screenToFlowPosition({
          x: centerX + (Math.random() - 0.5) * 200,
          y: centerY + (Math.random() - 0.5) * 200,
        });

        const newNode = {
          id: createId(),
          data: {},
          position: flowPosition,
          type: selection.type,
        };

        if (hasInitialTrigger) {
          return [newNode];
        }

        return [...nodes, newNode];
      });

      onOpenChange(false);
    },
    [setNodes, getNodes, onOpenChange, screenToFlowPosition],
  );

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetTrigger asChild>{children}</SheetTrigger>
      <SheetContent
        side="right"
        className="w-full gap-0 overflow-y-auto sm:max-w-md"
      >
        <SheetHeader className="border-b px-4 py-4">
          <SheetTitle>Add a node</SheetTitle>
          <SheetDescription>
            Choose a trigger to start your workflow or an action step to extend
            it.
          </SheetDescription>
        </SheetHeader>

        <div className="py-2">
          <p className="px-4 py-2 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
            Triggers
          </p>
          <div>
            {triggerNode.map((nodeType) => (
              <NodeOptionRow
                key={nodeType.type}
                nodeType={nodeType}
                onSelect={handleNodeSelect}
              />
            ))}
          </div>
        </div>

        <Separator />

        <div className="py-2">
          <p className="px-4 py-2 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
            Actions &amp; logic
          </p>
          <div>
            {executionNode.map((nodeType) => (
              <NodeOptionRow
                key={nodeType.type}
                nodeType={nodeType}
                onSelect={handleNodeSelect}
              />
            ))}
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
