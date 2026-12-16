"use client";

import Image from "next/image";
import {Link} from "@heroui/react";
import {msg} from "@lingui/core/macro";
import {Trans, useLingui} from "@lingui/react/macro";
import {Footer} from "@/components/Footer";
import {NavigationBar} from "@/components/NavigationBar";

const faq = [
    {
        question: msg({id: "PushPage.faqQrQuestion", message: "What if I can’t find a setup QR code?"}),
        answer: msg({
            id: "PushPage.faqQrAnswer",
            message:
                "Look for eduPUSH under the MFA or security settings in your institution’s portal. If it’s missing, ask your IT help desk whether eduPUSH is available for your account.",
        }),
    },
    {
        question: msg({id: "PushPage.faqExpiredQuestion", message: "What if my QR code has expired?"}),
        answer: msg({
            id: "PushPage.faqExpiredAnswer",
            message: "Start a new enrollment in your institution’s portal and scan the new QR code in eduMFA Push.",
        }),
    },
    {
        question: msg({id: "PushPage.faqNotificationQuestion", message: "What if I don’t get a notification?"}),
        answer: msg({
            id: "PushPage.faqNotificationAnswer",
            message:
                "Check that notifications are enabled for eduMFA Push in your phone’s settings. While the sign-in is still pending, open the app and pull down to refresh if your institution allows it.",
        }),
    },
    {
        question: msg({
            id: "PushPage.faqPlayServicesQuestion",
            message: "Can I use Android without Google Play Services?",
        }),
        answer: msg({
            id: "PushPage.faqPlayServicesAnswer",
            message:
                "Yes, if your institution allows polling. Open eduMFA Push during sign-in and pull down to check for requests manually.",
        }),
    },
    {
        question: msg({id: "PushPage.faqNewPhoneQuestion", message: "How do I set up a new phone?"}),
        answer: msg({
            id: "PushPage.faqNewPhoneAnswer",
            message:
                "Enroll a new token from your institution’s portal and test a sign-in on the new phone before removing the old token. If you’ve lost access to the old phone, use another sign-in method or contact your IT help desk.",
        }),
    },
    {
        question: msg({id: "PushPage.faqUnexpectedQuestion", message: "What if I didn’t start the sign-in?"}),
        answer: msg({
            id: "PushPage.faqUnexpectedAnswer",
            message:
                "Deny the request in the app. If unexpected requests keep arriving, contact your institution’s IT help desk.",
        }),
    },
];

export function PushSplash() {
    const {i18n, t} = useLingui();
    const isGerman = i18n.locale === "de";
    const badgeLocale = isGerman ? "de" : "en";

    return (
        <div className="flex min-h-screen flex-col bg-gray-100 text-gray-900" lang={i18n.locale}>
            <NavigationBar isPushPage />
            <main className="mx-auto w-full max-w-7xl grow px-4 py-8 sm:px-6 sm:py-12">
                <section className="grid items-center gap-8 rounded-3xl border border-gray-200 bg-white px-6 py-8 sm:p-10 lg:grid-cols-2 lg:gap-4 lg:p-12">
                    <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
                        <Image
                            src="/push/app-icon.png"
                            alt=""
                            width={64}
                            height={64}
                            className="mb-5 rounded-2xl shadow-sm"
                        />
                        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">eduMFA Push</h1>
                        <p className="mt-4 max-w-md text-lg text-gray-700">
                            <Trans id="PushPage.intro">
                                Approve or deny sign-in requests from your institution right on your phone.
                            </Trans>
                        </p>
                        <div className="mt-7 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
                            <a
                                className="inline-flex min-h-11 items-center rounded-lg"
                                href="https://apps.apple.com/app/id6841924485"
                            >
                                <Image
                                    src={`/push/app-store-${badgeLocale}.svg`}
                                    alt={isGerman ? "Laden im App Store" : "Download on the App Store"}
                                    width={120}
                                    height={40}
                                    className="h-10 w-auto"
                                />
                            </a>
                            <a
                                className="rounded-lg"
                                href="https://play.google.com/store/apps/details?id=io.edumfa.push"
                            >
                                <Image
                                    src={`/push/google-play-${badgeLocale}.png`}
                                    alt={isGerman ? "Jetzt bei Google Play" : "Get it on Google Play"}
                                    width={646}
                                    height={250}
                                    className={isGerman ? "h-[53px] w-auto" : "h-[60px] w-auto"}
                                />
                            </a>
                            <Link
                                className="min-h-11 px-2 text-sm"
                                href="https://github.com/eduMFA/push/releases/download/beta/1.0.0-beta.9/edumfa-push-beta-1.0.0-beta.9.apk"
                            >
                                <Trans id="PushPage.apkDownload">Android APK download (beta)</Trans>
                            </Link>
                        </div>
                    </div>
                    <Image
                        src="/push/review-sign-ins.png"
                        alt=""
                        width={1040}
                        height={720}
                        preload
                        className="mx-auto h-auto w-full max-w-lg"
                    />
                </section>

                <section
                    className="mt-8 grid items-start gap-6 rounded-2xl border border-gray-200 bg-white p-5 sm:p-8 lg:grid-cols-[2fr_1fr]"
                    aria-labelledby="push-users-heading"
                >
                    <div>
                        <h2 id="push-users-heading" className="text-2xl font-bold">
                            <Trans id="PushPage.usersTitle">Set up eduMFA Push</Trans>
                        </h2>
                        <ol className="mt-4 max-w-2xl list-decimal space-y-3 pl-5 text-gray-700">
                            <li>
                                <Trans id="PushPage.setupPortal">
                                    In your institution’s MFA portal, add an eduPUSH token to get a setup QR code.
                                </Trans>
                            </li>
                            <li>
                                <Trans id="PushPage.setupApp">
                                    In eduMFA Push, tap <strong>Add token</strong> and scan the code. Enable
                                    notifications to receive sign-in requests on your phone.
                                </Trans>
                            </li>
                            <li>
                                <Trans id="PushPage.setupTest">Test a sign-in and approve it in the app.</Trans>
                            </li>
                        </ol>
                    </div>
                    <aside className="rounded-xl border border-blue-100 bg-blue-50 p-5">
                        <h3 className="font-bold">
                            <Trans id="PushPage.migrationTitle">Already using eduMFA Authenticator?</Trans>
                        </h3>
                        <p className="mt-2 text-sm text-gray-700">
                            <Trans id="PushPage.migrationIntro">
                                Set up and test your new tokens before removing the old app.
                            </Trans>
                        </p>
                        <Link className="mt-3 text-sm" href={isGerman ? "/de/push/migration/" : "/push/migration/"}>
                            <Trans id="PushPage.migrationLink">Read the migration guide</Trans>
                        </Link>
                    </aside>
                </section>

                <section
                    className="mt-8 rounded-2xl border border-gray-200 bg-white p-5 sm:p-8"
                    aria-labelledby="push-faq-heading"
                >
                    <h2 id="push-faq-heading" className="text-2xl font-bold">
                        <Trans id="PushPage.faqTitle">Frequently asked questions</Trans>
                    </h2>
                    <div className="mt-3 divide-y divide-gray-200">
                        {faq.map(({question, answer}) => (
                            <details key={question.id} className="py-3">
                                <summary className="cursor-pointer font-semibold">{t(question)}</summary>
                                <p className="mt-2 max-w-3xl text-sm text-gray-700">{t(answer)}</p>
                            </details>
                        ))}
                    </div>
                </section>

                <section
                    className="mt-8 rounded-2xl border border-gray-200 bg-white p-5 sm:p-8 [&_code]:wrap-anywhere"
                    aria-labelledby="push-operators-heading"
                >
                    <h2 id="push-operators-heading" className="text-2xl font-bold">
                        <Trans id="PushPage.operatorsTitle">For eduMFA server operators</Trans>
                    </h2>
                    <p className="mt-2 max-w-3xl text-gray-700">
                        <Trans id="PushPage.operatorsIntro">
                            Choose how the app will receive sign-in requests, then configure the eduPUSH enrollment
                            policy and test it with a user account.
                        </Trans>
                    </p>
                    <div className="mt-5 grid gap-4 lg:grid-cols-2">
                        <div className="rounded-xl border border-blue-100 bg-blue-50 p-5">
                            <h3 className="text-lg font-bold">
                                <Trans id="PushPage.firebaseTitle">Push notifications via GWDG</Trans>
                            </h3>
                            <p className="mt-2 text-sm text-gray-700">
                                <Trans id="PushPage.firebaseAccess">
                                    Email{" "}
                                    <Link href="mailto:support@gwdg.de?subject=eduMFA%20Push%20Firebase%20access">
                                        support@gwdg.de
                                    </Link>{" "}
                                    to request the Firebase JSON configuration for eduMFA Push. Include your
                                    institution’s name and mention that you’re setting up an eduMFA server.
                                </Trans>
                            </p>
                            <p className="mt-2 text-sm text-gray-700">
                                <Trans id="PushPage.firebaseGateway">
                                    Store the JSON on the eduMFA server, add a Firebase provider under SMS Gateways, and
                                    select that provider in <code>edupush_firebase_configuration</code>.
                                </Trans>
                            </p>
                            <Link
                                className="mt-3 text-sm"
                                href="https://edumfa.readthedocs.io/en/latest/configuration/sms_gateway_config.html#firebase-provider"
                            >
                                <Trans id="PushPage.firebaseDocs">Firebase provider documentation</Trans>
                            </Link>
                        </div>
                        <div className="rounded-xl border border-gray-200 bg-gray-50 p-5">
                            <h3 className="text-lg font-bold">
                                <Trans id="PushPage.pollingTitle">Poll-only setup</Trans>
                            </h3>
                            <p className="mt-2 text-sm text-gray-700">
                                <Trans id="PushPage.pollingSetup">
                                    To run eduPUSH without Firebase, set <code>edupush_firebase_configuration</code> to{" "}
                                    <code>poll only</code> and set <code>edupush_allow_polling</code> to{" "}
                                    <code>allow</code> for the intended users.
                                </Trans>
                            </p>
                            <p className="mt-2 text-sm text-gray-700">
                                <Trans id="PushPage.pollingExperience">
                                    Users open eduMFA Push during sign-in or pull down to check for requests.
                                </Trans>
                            </p>
                        </div>
                    </div>
                    <h3 className="mt-6 text-lg font-bold">
                        <Trans id="PushPage.operatorsEnrollmentTitle">Enroll and test</Trans>
                    </h3>
                    <ol className="mt-3 max-w-3xl list-decimal space-y-2 pl-5 text-sm text-gray-700">
                        <li>
                            <Trans id="PushPage.operatorsEnrollment">
                                Enable enrollment for the <code>edupush</code> token type in the user policy.
                            </Trans>
                        </li>
                        <li>
                            <Trans id="PushPage.operatorsRegistration">
                                Set <code>edupush_registration_url</code> to the HTTPS URL your users’ phones can reach,
                                typically ending in <code>/ttype/edupush</code>.
                            </Trans>
                        </li>
                        <li>
                            <Trans id="PushPage.operatorsTest">
                                Enroll a test token from the portal and approve a sign-in using the delivery mode you
                                configured.
                            </Trans>
                        </li>
                    </ol>
                    <Link
                        className="mt-4"
                        href="https://edumfa.readthedocs.io/en/latest/tokens/tokentypes/edupush.html"
                    >
                        <Trans id="PushPage.documentation">eduPUSH documentation</Trans>
                    </Link>
                </section>

                <div className="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-3 text-sm">
                    <Link href="https://github.com/eduMFA/push">
                        <Trans id="PushPage.sourceCode">Source code</Trans>
                    </Link>
                    <Link href="/push/privacy/">
                        <Trans id="PushPage.privacy">Privacy policy</Trans>
                    </Link>
                </div>
            </main>
            <Footer />
        </div>
    );
}
