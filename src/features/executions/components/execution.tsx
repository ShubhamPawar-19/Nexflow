"use client";

import { formatDistanceToNow } from "date-fns";
import {
  CheckCircle2Icon,
  ClockIcon,
  Loader2Icon,
  XCircleIcon,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { executionStatus } from "@/generated/prisma/enums";
import { useSuspenseExecution } from "../hooks/use-executions";

const getStatusIcon = (status: executionStatus) => {
  switch (status) {
    case executionStatus.SUCCESS:
      return (
        <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-success-muted text-success">
          <CheckCircle2Icon className="size-5" />
        </div>
      );
    case executionStatus.FAILED:
      return (
        <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-destructive-muted text-destructive">
          <XCircleIcon className="size-5" />
        </div>
      );
    case executionStatus.RUNNING:
      return (
        <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-info-muted text-info">
          <Loader2Icon className="size-5 animate-spin" />
        </div>
      );
    default:
      return (
        <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground">
          <ClockIcon className="size-5" />
        </div>
      );
  }
};

const getStatusBadgeVariant = (status: executionStatus) => {
  switch (status) {
    case executionStatus.SUCCESS:
      return "success" as const;
    case executionStatus.FAILED:
      return "destructive" as const;
    case executionStatus.RUNNING:
      return "info" as const;
    default:
      return "secondary" as const;
  }
};

const formatStatus = (status: executionStatus) => {
  return status.charAt(0) + status.slice(1).toLowerCase();
};

export const ExecutionView = ({ executionId }: { executionId: string }) => {
  const { data: execution } = useSuspenseExecution(executionId);
  const [showStackTrace, setShowStackTrace] = useState(false);

  const duration = execution.completedAt
    ? Math.round(
        (new Date(execution.completedAt).getTime() -
          new Date(execution.startedAt).getTime()) /
          1000,
      )
    : null;

  return (
    <Card className="shadow-xs">
      <CardHeader className="flex flex-row items-center justify-between gap-4 border-b">
        <div className="flex items-center gap-3.5">
          {getStatusIcon(execution.status)}
          <div className="space-y-1">
            <CardTitle className="text-lg tracking-tight">
              {formatStatus(execution.status)}
            </CardTitle>
            <CardDescription>
              Execution for {execution.workflow.name}
            </CardDescription>
          </div>
        </div>
        <Badge variant={getStatusBadgeVariant(execution.status)}>
          {formatStatus(execution.status)}
        </Badge>
      </CardHeader>

      <CardContent className="space-y-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="space-y-1">
            <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              Workflow
            </p>
            <Link
              prefetch
              className="text-sm font-medium text-primary underline-offset-4 hover:underline"
              href={`/workflows/${execution.workflowId}`}
            >
              {execution.workflow.name}
            </Link>
          </div>

          <div className="space-y-1">
            <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              Status
            </p>
            <p className="text-sm text-foreground">
              {formatStatus(execution.status)}
            </p>
          </div>

          <div className="space-y-1">
            <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              Started
            </p>
            <p className="text-sm text-foreground">
              {formatDistanceToNow(execution.startedAt, { addSuffix: true })}
            </p>
          </div>

          {execution.completedAt ? (
            <div className="space-y-1">
              <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                Completed
              </p>
              <p className="text-sm text-foreground">
                {formatDistanceToNow(execution.completedAt, {
                  addSuffix: true,
                })}
              </p>
            </div>
          ) : null}

          {duration !== null ? (
            <div className="space-y-1">
              <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                Duration
              </p>
              <p className="text-sm font-mono text-foreground">{duration}s</p>
            </div>
          ) : null}

          <div className="space-y-1 sm:col-span-2">
            <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              Event ID
            </p>
            <p className="break-all font-mono text-xs text-foreground">
              {execution.inngestEventId}
            </p>
          </div>
        </div>

        {execution.error && (
          <div className="space-y-3 rounded-lg border border-destructive/20 bg-destructive-muted p-4">
            <div className="space-y-1.5">
              <p className="text-sm font-medium text-destructive">Error</p>
              <p className="font-mono text-sm text-destructive/90">
                {execution.error}
              </p>
            </div>

            {execution.errorStack && (
              <Collapsible
                open={showStackTrace}
                onOpenChange={setShowStackTrace}
              >
                <CollapsibleTrigger asChild>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-destructive hover:bg-destructive/10 hover:text-destructive"
                  >
                    {showStackTrace ? "Hide stack trace" : "Show stack trace"}
                  </Button>
                </CollapsibleTrigger>
                <CollapsibleContent>
                  <pre className="mt-3 overflow-auto rounded-md border border-destructive/15 bg-background/80 p-3 font-mono text-xs text-destructive">
                    {execution.errorStack}
                  </pre>
                </CollapsibleContent>
              </Collapsible>
            )}
          </div>
        )}

        {execution.output && (
          <div className="space-y-2 rounded-lg border bg-muted/50 p-4">
            <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              Output
            </p>
            <pre className="overflow-auto rounded-md bg-background p-3 font-mono text-xs text-foreground">
              {JSON.stringify(execution.output, null, 2)}
            </pre>
          </div>
        )}
      </CardContent>
    </Card>
  );
};
