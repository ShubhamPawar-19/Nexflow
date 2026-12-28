import { CredentialView } from "@/features/credentials/components/credential";
import { CredentialsLoading , CredentialsError } from "@/features/credentials/components/credentials";
import { prefetchCredential } from "@/features/credentials/server/prefetch";
import { requireAuth } from "@/lib/auth-utils";
import { HydrateClient } from "@/trpc/server";
import { Suspense } from "react";
import { ErrorBoundary } from "react-error-boundary";

interface PageProps {
    params: Promise<{
        credentialId : string;
    }>
}

const Page = async ({params}: PageProps ) =>{
    await requireAuth();
    const { credentialId } = await params;
    prefetchCredential(credentialId);

    return (
    <div className="h-full p-4 md:px-8 md:py-6">
                <div className="mx-auto flex h-full w-full max-w-3xl flex-col gap-y-6">
                    <HydrateClient>
                        <ErrorBoundary fallback={<CredentialsError />}>
                        <Suspense fallback={<CredentialsLoading />}>
                    <CredentialView credentialId={credentialId}/>
                        </Suspense>
                        </ErrorBoundary>
                </HydrateClient>
                </div>
            </div>
    )
};

export default Page;