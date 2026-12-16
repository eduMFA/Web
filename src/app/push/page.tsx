import "../[locale]/globals.css";
import type {Metadata} from "next";
import {Providers} from "@/app/[locale]/providers";
import {PushSplash} from "@/components/PushSplash";
import {loadMessages} from "@/i18n/messages";
import {defaultLocale} from "@/i18n/routing";

export const metadata: Metadata = {
    title: "eduMFA Push",
    description: "Approve or deny eduMFA sign-in requests from your phone.",
    alternates: {
        canonical: "https://edumfa.io/push/",
        languages: {
            en: "https://edumfa.io/push/",
            de: "https://edumfa.io/de/push/",
        },
    },
};

export default function PushPage() {
    return (
        <Providers locale={defaultLocale} messages={loadMessages(defaultLocale)}>
            <PushSplash />
        </Providers>
    );
}
