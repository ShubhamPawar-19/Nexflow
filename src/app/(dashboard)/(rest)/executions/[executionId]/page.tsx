import { ExecutionView } from "@/features/executions/components/execution";
import { ExecutionsError, ExecutionsLoading } from "@/features/executions/components/executions";
import { prefetchExecution } from "@/features/executions/server/prefetch";
import { requireAuth } from "@/lib/auth-utils";
import { HydrateClient } from "@/trpc/server";
import { Suspense } from "react";
import { ErrorBoundary } from "react-error-boundary";

interface PageProps {
    params: Promise<{
        executionId: string;
    }>
}

const Page = async ({ params }: PageProps) => {
    await requireAuth();

    const { executionId } = await params;
    await prefetchExecution(executionId);
    return (
        <div className="h-full p-4 md:px-8 md:py-6">
            <div className="mx-auto flex h-full w-full max-w-3xl flex-col gap-y-6">
                <HydrateClient>
                    <ErrorBoundary fallback={<ExecutionsError />}>
                        <Suspense fallback={<ExecutionsLoading />}>
                            <ExecutionView executionId={executionId} />
                        </Suspense>
                    </ErrorBoundary>
                </HydrateClient>
            </div>
        </div>
    )
};

export default Page;