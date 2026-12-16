"use client";

import React from "react";
import organizationData from "@/data/users.json";
import {User} from "@/types/organizationTypes";
import {Link, ScrollShadow} from "@heroui/react";
import {OrganizationBox} from "@/components/OrganizationBox";
import {NavigationBar} from "@/components/NavigationBar";
import {Trans} from "@lingui/react/macro";
import {Footer} from "@/components/Footer";

const organizations = organizationData as User[];

export default function Home() {
    return (
        <main className="flex flex-col min-h-screen bg-gray-100">
            <NavigationBar />
            <div className="container mx-auto px-4 py-8 grow">
                <section className="mb-8">
                    <h2 className="text-2xl font-bold mb-4">
                        <Trans id="HomePage.aboutTitle">About eduMFA</Trans>
                    </h2>
                    <p className="text-gray-700">
                        <Trans id="HomePage.aboutContent">
                            eduMFA is a self-hosted multi-factor authentication server for universities and research
                            institutions. It adds authentication methods such as passkeys, one-time codes, and push
                            approvals to services that institutions already run.
                            <br />
                            <br />
                            The project began as a fork of privacyIDEA and is licensed under the AGPLv3.
                        </Trans>
                    </p>
                </section>

                <section className="mb-8">
                    <h2 className="text-2xl font-bold mb-4">
                        <Trans id="HomePage.featuresTitle">Key Features</Trans>
                    </h2>
                    <div className="text-gray-700">
                        <Trans id="HomePage.featuresContent">
                            <ul className="list-disc list-inside mt-2">
                                <li>
                                    Connect eduMFA to the Shibboleth Identity Provider for campus single sign-on with
                                    the{" "}
                                    <Link
                                        href="https://edumfa.readthedocs.io/en/latest/integrations/shibboleth.html"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        fudiscr plugin
                                        <Link.Icon />
                                    </Link>
                                    , which supports token-based MFA and passkey sign-in
                                </li>
                                <li>Support for passkeys and WebAuthn security keys</li>
                                <li>Time-based and event-based one-time passwords</li>
                                <li>
                                    Approve or deny eduPUSH sign-in requests with the{" "}
                                    <Link
                                        href="https://edumfa.readthedocs.io/en/latest/tokens/tokentypes/edupush.html"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        eduMFA Authenticator
                                        <Link.Icon />
                                    </Link>{" "}
                                    for Android and iOS
                                </li>
                                <li>Integration with existing user directories such as LDAP</li>
                                <li>A web interface for token administration and self-service enrollment</li>
                                <li>A REST API for integrating applications</li>
                            </ul>
                        </Trans>
                    </div>
                </section>

                <section className="mb-8">
                    <h2 className="text-2xl font-bold mb-4">
                        <Trans id="HomePage.reasonTitle">How eduMFA Fits into Campus IT</Trans>
                    </h2>
                    <p className="text-gray-700">
                        <Trans id="HomePage.reasonContent">
                            eduMFA runs alongside existing campus services. Administrators can connect it to their
                            identity provider to add MFA to single sign-on. The{" "}
                            <Link
                                href="https://github.com/eduMFA/edumfa-radius"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                eduMFA FreeRADIUS plugin
                                <Link.Icon />
                            </Link>{" "}
                            connects RADIUS-enabled services such as VPNs to eduMFA. It can run as a module in an
                            existing FreeRADIUS 3.x installation or in a container.
                            <br />
                            <br />
                            Passkeys and WebAuthn security keys provide phishing-resistant authentication. Institutions
                            can also offer one-time codes or push approvals to support different devices and sign-in
                            workflows.
                            <br />
                            <br />
                            The{" "}
                            <Link
                                href="https://github.com/eduMFA/edumfa-credential-provider"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                eduMFA Credential Provider
                                <Link.Icon />
                            </Link>{" "}
                            project brings one-time codes and push approvals to Windows desktop and server sign-in. It
                            is in development, and{" "}
                            <Link
                                href="https://github.com/eduMFA/edumfa-credential-provider/issues/8"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                WebAuthn support for Windows sign-in is still pending
                                <Link.Icon />
                            </Link>
                            .
                        </Trans>
                    </p>
                </section>

                <section className="mb-8">
                    <h2 className="text-2xl font-bold mb-4">
                        <Trans id="HomePage.supportTitle">Support and Development</Trans>
                    </h2>
                    <div className="text-gray-700">
                        <Trans id="HomePage.supportContent">
                            The project is developed by contributors from higher education and research IT.
                            <ul className="list-disc list-inside mt-2">
                                <li>DAASI International, GWDG, and Ssystems offer commercial support for eduMFA.</li>
                                <li>
                                    Contributors include Freie Universität Berlin, GWDG, Hochschule München, and the
                                    University of Bamberg.
                                </li>
                                <li>
                                    Use the{" "}
                                    <Link
                                        href="https://www.listserv.dfn.de/sympa/info/edumfa-users"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        user mailing list
                                        <Link.Icon />
                                    </Link>{" "}
                                    to ask questions and share deployment experience.
                                </li>
                                <li>Report bugs and propose features in the project’s GitHub issue tracker.</li>
                            </ul>
                        </Trans>
                    </div>
                </section>

                <section className="mb-8">
                    <h2 className="text-2xl font-bold mb-4">
                        <Trans id="HomePage.orgTitle">eduMFA Organization Directory</Trans>
                    </h2>
                    <ScrollShadow className="max-h-96">
                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-4 p-4">
                            {organizations.map((org, index) => (
                                <OrganizationBox user={org} key={index} />
                            ))}
                        </div>
                    </ScrollShadow>
                    <p className="text-gray-500 mt-2 text-sm italic">
                        <Trans id="HomePage.orgFooter">
                            <Link
                                href="https://github.com/eduMFA/Web/issues/new/choose"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                Add, update, or remove your organization listing
                                <Link.Icon />
                            </Link>
                            .
                        </Trans>
                    </p>
                </section>

                <section className="mb-8">
                    <h2 className="text-2xl font-bold mb-4">
                        <Trans id="HomePage.installTitle">Installation</Trans>
                    </h2>
                    <p className="text-gray-700">
                        <Trans id="HomePage.installContent">
                            eduMFA can be installed from the Python Package Index or with Ubuntu packages, a container
                            image, or Helm. The project also documents migration from privacyIDEA 3.9.2.
                            <br />
                            <br />
                            See the{" "}
                            <Link
                                href="https://edumfa.readthedocs.io/en/latest/installation/index.html"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                installation guide
                                <Link.Icon />
                            </Link>{" "}
                            for system requirements and setup instructions.
                        </Trans>
                    </p>
                </section>
            </div>
            <Footer />
        </main>
    );
}
