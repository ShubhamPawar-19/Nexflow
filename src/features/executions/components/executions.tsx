"use client";

import { formatDistanceToNow } from "date-fns";
import {
  CheckCircle2Icon,
  ClockIcon,
  Loader2Icon,
  XCircleIcon,
} from "lucide-react";
import {
  EmptyView,
  EntityContainer,
  EntityHeader,
  EntityItem,
  EntityList,
  EntityPagination,
  ErrorView,
  LoadingView,
} from "@/components/entity-components";
import { Badge } from "@/components/ui/badge";
import type { Execution } from "@/generated/prisma/client";
import type { executionStatus } from "@/generated/prisma/enums";
import { useSuspenseExecutions } from "../hooks/use-executions";
import { useExecutionsParams } from "../hooks/use-executions-params";

export const ExecutionsList = () => {
  const executions = useSuspenseExecutions();

  return (
    <EntityList
      items={executions.data.items}
      getkey={(execution) => execution.id}
      renderItems={(execution) => <ExecutionItem data={execution} />}
      emptyView={<ExecutionsEmpty />}
    />
  );
};

export const ExecutionsHeader = () => {
  return (
    <EntityHeader
      title="Executions"
      description="View your workflow execution history"
    />
  );
};

export const ExecutionsPagination = () => {
  const executions = useSuspenseExecutions();
  const [params, setParams] = useExecutionsParams();

  return (
    <EntityPagination
      disabled={executions.isFetching}
      totalPages={executions.data.totalCount}
      page={executions.data.page}
      onPageChange={(page) => setParams({ ...params, page })}
    />
  );
};

export const ExecutionsContainer = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  return (
    <EntityContainer
      header={<ExecutionsHeader />}
      pagination={<ExecutionsPagination />}
    >
      {children}
    </EntityContainer>
  );
};

export const ExecutionsLoading = () => {
  return <LoadingView message="Loading executions..." />;
};

export const ExecutionsError = () => {
  return <ErrorView message="Error loading executions" />;
};

export const ExecutionsEmpty = () => {
  return (
    <EmptyView message="You haven't started any executions yet. Get started by running your first workflow." />
  );
};

const getStatusIcon = (status: Execution["status"]) => {
  switch (status) {
    case "SUCCESS":
      return (
        <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-success-muted text-success">
          <CheckCircle2Icon className="size-4" />
        </div>
      );
    case "FAILED":
      return (
        <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-destructive-muted text-destructive">
          <XCircleIcon className="size-4" />
        </div>
      );
    case "RUNNING":
      return (
        <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-info-muted text-info">
          <Loader2Icon className="size-4 animate-spin" />
        </div>
      );
    default:
      return (
        <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground">
          <ClockIcon className="size-4" />
        </div>
      );
  }
};

const getStatusBadgeVariant = (status: Execution["status"]) => {
  switch (status) {
    case "SUCCESS":
      return "success" as const;
    case "FAILED":
      return "destructive" as const;
    case "RUNNING":
      return "info" as const;
    default:
      return "secondary" as const;
  }
};

const formStatus = (status: executionStatus) => {
  return status.charAt(0) + status.slice(1).toLowerCase();
};

export const ExecutionItem = ({
  data,
}: {
  data: Execution & {
    workflow: {
      id: string;
      name: string;
    };
  };
}) => {
  const duration = data.completedAt
    ? Math.round(
        (new Date(data.completedAt).getTime() -
          new Date(data.startedAt).getTime()) /
          1000,
      )
    : null;

  const subtitle = (
    <>
      {data.workflow.name} &bull; Started{" "}
      {formatDistanceToNow(data.startedAt, { addSuffix: true })}
      {duration !== null && <> &bull; Took {duration}s</>}
    </>
  );

  return (
    <EntityItem
      href={`/executions/${data.id}`}
      title={formStatus(data.status)}
      subtitle={subtitle}
      image={getStatusIcon(data.status)}
      actions={
        <Badge variant={getStatusBadgeVariant(data.status)}>
          {formStatus(data.status)}
        </Badge>
      }
    />
  );
};
