import "../../[locale]/globals.css";
import type {Metadata} from "next";
import {Providers} from "@/app/[locale]/providers";
import {PushMigration} from "@/components/PushMigration";
import {loadMessages} from "@/i18n/messages";
import {defaultLocale} from "@/i18n/routing";

export const metadata: Metadata = {
    title: "Switch to eduMFA Push",
    alternates: {
        canonical: "https://edumfa.io/push/migration/",
        languages: {
            en: "https://edumfa.io/push/migration/",
            de: "https://edumfa.io/de/push/migration/",
        },
    },
};

export default function PushMigrationPage() {
    return (
        <Providers locale={defaultLocale} messages={loadMessages(defaultLocale)}>
            <PushMigration />
        </Providers>
    );
}
