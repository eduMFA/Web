import {Link} from "@heroui/react";
import React, {useSyncExternalStore} from "react";
import {Trans} from "@lingui/react/macro";

const firstYear = 2024;
const subscribe = () => () => {};
const getCurrentYear = () => new Date().getUTCFullYear();
// Keep the static HTML and initial hydration in sync across calendar years.
const getStaticYear = () => firstYear;

export const Footer: React.FC = () => {
    const currentYear = useSyncExternalStore(subscribe, getCurrentYear, getStaticYear);
    const copyrightYears = currentYear > firstYear ? `${firstYear} - ${currentYear}` : String(firstYear);

    return (
        <footer className="bg-gray-800 text-white py-4">
            <div className="container mx-auto px-4 text-center">
                <p>
                    <Trans id="Footer.copyright">© {copyrightYears} eduMFA. All rights reserved.</Trans>
                </p>
                <Link
                    href="https://www.fu-berlin.de/en/redaktion/impressum/"
                    className="text-white hover:text-gray-300"
                >
                    <Trans id="Footer.imprint">Imprint</Trans>
                </Link>
            </div>
        </footer>
    );
};
