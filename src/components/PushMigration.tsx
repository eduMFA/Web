"use client";

import {Link} from "@heroui/react";
import {msg} from "@lingui/core/macro";
import {Trans, useLingui} from "@lingui/react/macro";
import {Footer} from "@/components/Footer";
import {NavigationBar} from "@/components/NavigationBar";

const faq = [
    {
        question: msg({id: "PushMigration.faqTransferQuestion", message: "Can I transfer my existing tokens?"}),
        answer: msg({
            id: "PushMigration.faqTransferAnswer",
            message:
                "Each account needs a new eduPUSH token. Generate a fresh setup QR code through your institution’s portal and enroll it in eduMFA Push.",
        }),
    },
    {
        question: msg({
            id: "PushMigration.faqQrQuestion",
            message: "What if the old app says the token requires eduMFA Push?",
        }),
        answer: msg({
            id: "PushMigration.faqQrAnswer",
            message:
                "Open eduMFA Push directly and scan the setup code from Add token. If enrollment has expired, generate a fresh code in the portal.",
        }),
    },
    {
        question: msg({
            id: "PushMigration.faqSamePhoneQuestion",
            message: "What if the QR code is on the phone I’m setting up?",
        }),
        answer: msg({
            id: "PushMigration.faqSamePhoneAnswer",
            message:
                "Open the portal on another device to scan the code, or use Upload QR Code in eduMFA Push to select an image of the code. Keep the image private and delete it after enrollment.",
        }),
    },
    {
        question: msg({
            id: "PushMigration.faqUnavailableQuestion",
            message: "What if my portal won’t let me add another token?",
        }),
        answer: msg({
            id: "PushMigration.faqUnavailableAnswer",
            message:
                "Your institution may limit how many tokens you can enroll. Contact your IT help desk for its migration process before removing your working token.",
        }),
    },
    {
        question: msg({
            id: "PushMigration.faqAccessQuestion",
            message: "What if I’ve already lost access to the old app?",
        }),
        answer: msg({
            id: "PushMigration.faqAccessAnswer",
            message:
                "Use another sign-in method if your institution offers one. If you can’t sign in, contact your IT help desk to recover access and enroll a new token.",
        }),
    },
];

export function PushMigration() {
    const {i18n, t} = useLingui();
    const pushHref = i18n.locale === "de" ? "/de/push/" : "/push/";

    return (
        <div className="flex min-h-screen flex-col bg-gray-100 text-gray-900" lang={i18n.locale}>
            <NavigationBar />
            <main className="mx-auto w-full max-w-3xl grow px-4 py-8 sm:px-6 sm:py-12">
                <article className="rounded-3xl border border-gray-200 bg-white p-6 sm:p-10">
                    <Link href={pushHref}>eduMFA Push</Link>
                    <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
                        <Trans id="PushMigration.title">Switch to eduMFA Push</Trans>
                    </h1>
                    <p className="mt-3 text-gray-700">
                        <Trans id="PushMigration.intro">
                            If you use the legacy eduMFA Authenticator, enroll a new eduPUSH token for each account you
                            use in the app.
                        </Trans>
                    </p>
                    <p className="mt-5 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm font-medium text-amber-950">
                        <Trans id="PushMigration.keepOldApp">
                            Keep eduMFA Authenticator installed until you’ve confirmed that you can sign in to every
                            account with eduMFA Push.
                        </Trans>
                    </p>
                    <h2 className="mt-8 text-xl font-bold">
                        <Trans id="PushMigration.stepsTitle">Move your accounts</Trans>
                    </h2>
                    <ol className="mt-4 list-decimal space-y-4 pl-5 text-gray-700 marker:font-semibold">
                        <li>
                            <Trans id="PushMigration.install">
                                <Link href={pushHref}>Install eduMFA Push</Link> alongside eduMFA Authenticator. If your
                                institution uses push notifications, allow them in the new app.
                            </Trans>
                        </li>
                        <li>
                            <Trans id="PushMigration.enroll">
                                Sign in to your institution’s MFA portal using your existing token or another sign-in
                                method. Start a new eduPUSH enrollment, then open eduMFA Push, tap{" "}
                                <strong>Add token</strong>, and scan the setup QR code.
                            </Trans>
                        </li>
                        <li>
                            <Trans id="PushMigration.verify">
                                Keep your portal session open and test a separate sign-in. Select your new token if
                                prompted and approve the request in eduMFA Push. Repeat for every account you use in the
                                old app.
                            </Trans>
                        </li>
                        <li>
                            <Trans id="PushMigration.retire">
                                Once all accounts work in eduMFA Push, follow your institution’s instructions for
                                removing the old tokens from its portal. You can then uninstall eduMFA Authenticator.
                            </Trans>
                        </li>
                    </ol>
                    <section className="mt-8 border-t border-gray-200 pt-6" aria-labelledby="migration-faq-heading">
                        <h2 id="migration-faq-heading" className="text-xl font-bold">
                            <Trans id="PushPage.faqTitle">Frequently asked questions</Trans>
                        </h2>
                        <div className="mt-3 divide-y divide-gray-200">
                            {faq.map(({question, answer}) => (
                                <details key={question.id} className="py-3">
                                    <summary className="cursor-pointer font-semibold">{t(question)}</summary>
                                    <p className="mt-2 text-sm text-gray-700">{t(answer)}</p>
                                </details>
                            ))}
                        </div>
                    </section>
                </article>
            </main>
            <Footer />
        </div>
    );
}
