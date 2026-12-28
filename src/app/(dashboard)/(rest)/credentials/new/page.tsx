import { CredentialForm } from "@/features/credentials/components/credential";
import { requireAuth } from "@/lib/auth-utils";

const Page = async () => {
    await requireAuth();

    return (
        <div className="h-full p-4 md:px-8 md:py-6">
            <div className="mx-auto flex h-full w-full max-w-3xl flex-col gap-y-6">
                <CredentialForm />
            </div>
        </div>
    );
}
export default Page;