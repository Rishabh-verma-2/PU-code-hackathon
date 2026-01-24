"use client";

import { useLanguage } from "@/context/LanguageContext";

export default function TermsOfService() {
    const { t } = useLanguage();

    return (
        <div className="bg-white min-h-screen pt-40 pb-16 px-4 md:px-6">
            <div className="max-w-3xl mx-auto prose prose-green prose-lg">
                <h1 className="text-center font-black text-3xl md:text-4xl text-gray-900 mb-8">{t("terms.title")}</h1>
                <p className="text-gray-500 text-center mb-12">{t("terms.lastUpdated")}</p>

                <div className="space-y-8">
                    <section>
                        <h2 className="text-xl font-bold text-gray-900 mb-3">{t("terms.sec1.title")}</h2>
                        <p className="text-gray-600 text-base leading-relaxed">
                            {t("terms.sec1.desc")}
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-gray-900 mb-3">{t("terms.sec2.title")}</h2>
                        <p className="text-gray-600 text-base leading-relaxed">
                            {t("terms.sec2.desc")}
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-gray-900 mb-3">{t("terms.sec3.title")}</h2>
                        <ul className="list-disc pl-5 text-gray-600 space-y-2">
                            <li>{t("terms.sec3.item1")}</li>
                            <li>{t("terms.sec3.item2")}</li>
                            <li>{t("terms.sec3.item3")}</li>
                            <li>{t("terms.sec3.item4")}</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-gray-900 mb-3">{t("terms.sec4.title")}</h2>
                        <p className="text-gray-600 text-base leading-relaxed">
                            {t("terms.sec4.desc")}
                        </p>
                    </section>
                </div>
            </div>
        </div>
    );
}
