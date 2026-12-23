"use client";

import {useEffect} from "react";

const policies = {
    de: "https://edumfa-ds.gwdg.de/",
    en: "https://edumfa-ds.gwdg.de/en/",
};

export default function AppPrivacy() {
    useEffect(() => {
        const language = navigator.language.split("-")[0];
        window.location.replace(language === "de" ? policies.de : policies.en);
    }, []);

    return (
        <p>
            <a href={policies.en} lang="en">
                Privacy Notice
            </a>
            {" · "}
            <a href={policies.de} lang="de">
                Datenschutzerklärung
            </a>
        </p>
    );
}
