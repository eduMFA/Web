import type {Metadata} from "next";
import {PushSplash} from "@/components/PushSplash";

export async function generateMetadata({params}: {params: Promise<{locale: string}>}): Promise<Metadata> {
    const {locale} = await params;
    return {
        title: "eduMFA Push",
        description:
            locale === "de"
                ? "Bestätigen oder lehne eduMFA-Anmeldeanfragen direkt auf deinem Smartphone ab."
                : "Approve or deny eduMFA sign-in requests from your phone.",
        alternates: {
            canonical: locale === "de" ? "https://edumfa.io/de/push/" : "https://edumfa.io/push/",
            languages: {
                en: "https://edumfa.io/push/",
                de: "https://edumfa.io/de/push/",
            },
        },
    };
}

export default function LocalizedPushPage() {
    return <PushSplash />;
}
