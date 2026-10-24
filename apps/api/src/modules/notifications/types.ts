export interface PushNotificationMessage {
    to: string;
    title: string;
    body: string;
    data: Record<string, string>;
    sound: string,
    priority?: "default" | "normal" | "high";
}

export type PushNotificationResult =
    | {
        status: "accepted";
        providerMessageId: string;
    }
    | {
        status: "failed";
        message: string;
    };
