
import type { NodeExecutor } from "@/features/executions/types";
import { gmailTriggerChannel } from "@/inngest/channels/gmail-trigger";
import { parseGmailMessage } from "@/lib/gmail/parse-message";
import { gmail_v1 } from "googleapis";

type GmailTriggerData = Record<string, unknown>;

export const gmailTriggerExecutor: NodeExecutor<GmailTriggerData> =
    async ({
        nodeId,
        context,
        step,
        publish,
    }) => {
        await publish(
            gmailTriggerChannel().status({
                nodeId,
                status: "loading",
            }),
        );

        try {
            const result = await step.run(
                "gmail-trigger",
                async () => {
                    const gmailContext = context as {
                        gmail?: {
                            message?: gmail_v1.Schema$Message;
                        };
                    };

                    const message = gmailContext.gmail?.message;

                    if (!message) {
                        throw new Error(
                            "Gmail Trigger: Message data is missing",
                        );
                    }

                    const parsedMessage = parseGmailMessage(message);

                    return {
                        ...context,
                        gmail: {
                            ...gmailContext.gmail,
                            ...parsedMessage,
                        },
                    };
                },
            );

            await publish(
                gmailTriggerChannel().status({
                    nodeId,
                    status: "success",
                }),
            );

            return result;
        } catch (error) {
            await publish(
                gmailTriggerChannel().status({
                    nodeId,
                    status: "error",
                }),
            );

            throw error;
        }
    };
