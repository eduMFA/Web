import type {Metadata} from "next";
import {PushMigration} from "@/components/PushMigration";

export async function generateMetadata({params}: {params: Promise<{locale: string}>}): Promise<Metadata> {
    const {locale} = await params;
    return {
        title: locale === "de" ? "Zu eduMFA Push wechseln" : "Switch to eduMFA Push",
        alternates: {
            canonical: locale === "de" ? "https://edumfa.io/de/push/migration/" : "https://edumfa.io/push/migration/",
            languages: {
                en: "https://edumfa.io/push/migration/",
                de: "https://edumfa.io/de/push/migration/",
            },
        },
    };
}

export default function LocalizedPushMigrationPage() {
    return <PushMigration />;
}
