import React from 'react';
import { useLanguage } from '@/context/LanguageContext';

const ProblemSolution = () => {
    const { t } = useLanguage();

    return (
        <section className="py-6 bg-linear-to-b from-white to-green-50/50">
            <div className="container mx-auto px-4 max-w-6xl">

                {/* PART A — THE PROBLEM */}
                <div className="mb-8">
                    <div className="text-center max-w-3xl mx-auto mb-12">
                        <h2 className="text-3xl md:text-4xl font-extrabold text-green-950 mb-6 leading-tight">
                            {t("problem.title").split("Crop Trading").map((part, i, arr) => (
                                <React.Fragment key={i}>
                                    {part}
                                    {i < arr.length - 1 && <span className="text-red-600">Crop Trading</span>}
                                </React.Fragment>
                            ))}
                        </h2>
                        <p className="text-lg text-gray-600">
                            {t("problem.subtitle")}
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-8 items-center max-w-5xl mx-auto">
                        <div className="relative order-2 md:order-1">
                            {/* Abstract visual representation of "Broken" system */}
                            <div className="absolute -inset-4 bg-red-50 rounded-full blur-3xl opacity-40"></div>
                            <div className="relative bg-white p-8 rounded-3xl shadow-xl border border-red-50">
                                <ul className="space-y-6">
                                    {[
                                        t("problem.point1"),
                                        t("problem.point2"),
                                        t("problem.point3"),
                                        t("problem.point4")
                                    ].map((item, index) => (
                                        <li key={index} className="flex items-start gap-4">
                                            <div className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center shrink-0 mt-0.5">
                                                <svg className="w-5 h-5 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
                                                </svg>
                                            </div>
                                            <span className="text-lg text-gray-800 font-medium">{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>

                        {/* Context/Image placeholder */}
                        <div className="order-1 md:order-2 text-center md:text-left space-y-4">
                            <span className="inline-block py-1 px-3 rounded-full bg-red-100 text-red-700 text-xs font-bold uppercase tracking-wider mb-2">{t("problem.reality")}</span>
                            <h3 className="text-2xl font-bold text-gray-900">{t("problem.fragmentation")}</h3>
                            <p className="text-gray-600 leading-relaxed">
                                {t("problem.fragmentationDesc")}
                            </p>
                        </div>
                    </div>
                </div>

                {/* PART B — WHY SMARTFASAL? */}
                <div>
                    <div className="text-center mb-16">
                        <span className="inline-block py-1 px-3 rounded-full bg-green-100 text-green-700 text-xs font-bold uppercase tracking-wider mb-4">{t("solution.badge")}</span>
                        <h2 className="text-3xl md:text-4xl font-extrabold text-green-950">
                            {t("solution.title").split("SmartFasal").map((part, i, arr) => (
                                <React.Fragment key={i}>
                                    {part}
                                    {i < arr.length - 1 && <span className="text-green-600">SmartFasal</span>}
                                </React.Fragment>
                            ))}
                        </h2>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        <ValueCard
                            title={t("solution.transparency.title")}
                            description={t("solution.transparency.desc")}
                            icon={
                                <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path></svg>
                            }
                        />
                        <ValueCard
                            title={t("solution.direct.title")}
                            description={t("solution.direct.desc")}
                            icon={
                                <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4"></path></svg>
                            }
                        />
                        <ValueCard
                            title={t("solution.location.title")}
                            description={t("solution.location.desc")}
                            icon={
                                <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                            }
                        />
                        <ValueCard
                            title={t("solution.role.title")}
                            description={t("solution.role.desc")}
                            icon={
                                <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"></path></svg>
                            }
                        />
                    </div>
                </div>

            </div>
        </section>
    );
};

const ValueCard = ({ title, description, icon }: { title: string, description: string, icon: React.ReactNode }) => (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-green-50 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group">
        <div className="flex items-center gap-4 mb-3 md:block md:mb-0">
            <div className="w-12 h-12 rounded-xl bg-green-50 flex items-center justify-center shrink-0 md:mb-4 group-hover:bg-green-600 transition-colors duration-300">
                <div className="group-hover:text-white transition-colors duration-300">
                    {icon}
                </div>
            </div>
            <h3 className="text-lg font-bold text-gray-900 md:mb-2">{title}</h3>
        </div>
        <p className="text-sm text-gray-600 leading-relaxed font-medium">
            {description}
        </p>
    </div>
);

export default ProblemSolution;

