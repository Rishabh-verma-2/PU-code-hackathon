"use client";

import { useState } from "react";
import Link from "next/link";
import { LOCATION_DATA } from "../../data/locations";

type Language = "en" | "hi";

const translations = {
    en: {
        nameLabel: "Full Name",
        namePlaceholder: "Enter your full name",
        phoneLabel: "Mobile Number",
        phonePlaceholder: "Enter 10-digit mobile number",
        locationLabel: "Select your Location",
        useCurrentLocation: "Use Current Location",
        orLabel: "OR",
        statePlaceholder: "Select State",
        districtPlaceholder: "Select District",
        mandiPlaceholder: "Select Mandi",
        submitButton: "Continue",
        trustText: "Your data is secure & encrypted",
        backLink: "Back to Home"
    },
    hi: {
        nameLabel: "पूरा नाम",
        namePlaceholder: "अपना पूरा नाम दर्ज करें",
        phoneLabel: "मोबाइल नंबर",
        phonePlaceholder: "10-अंकीय मोबाइल नंबर दर्ज करें",
        locationLabel: "अपना स्थान चुनें",
        useCurrentLocation: "वर्तमान स्थान का उपयोग करें",
        orLabel: "या",
        statePlaceholder: "राज्य चुनें",
        districtPlaceholder: "ज़िला चुनें",
        mandiPlaceholder: "मंडी चुनें",
        submitButton: "जारी रखें",
        trustText: "आपका डेटा सुरक्षित है",
        backLink: "होम पर वापस जाएं"
    }
};

export default function Onboarding() {
    const [lang, setLang] = useState<Language>("en");
    const t = translations[lang];

    const [locationLoading, setLocationLoading] = useState(false);

    // Form State
    const [name, setName] = useState("");
    const [phoneNumber, setPhoneNumber] = useState("");

    // Location State
    const [selectedState, setSelectedState] = useState("");
    const [selectedDistrict, setSelectedDistrict] = useState("");
    const [selectedMandi, setSelectedMandi] = useState("");

    const handleUseCurrentLocation = () => {
        if (!navigator.geolocation) {
            alert("Geolocation is not supported by your browser");
            return;
        }

        setLocationLoading(true);
        navigator.geolocation.getCurrentPosition(
            (position) => {
                const { latitude, longitude } = position.coords;
                setTimeout(() => {
                    // Mock: Auto-select Maharashtra -> Pune -> Pune Mandi
                    setSelectedState("Maharashtra");
                    setSelectedDistrict("Pune");
                    setSelectedMandi("Pune Mandi");

                    alert(`Location detected: ${latitude.toFixed(4)}, ${longitude.toFixed(4)}\n(Auto-filled: Maharashtra, Pune, Pune Mandi)`);
                    setLocationLoading(false);
                }, 1500);
            },
            (error) => {
                console.error(error);
                alert("Unable to retrieve your location. Please enter manually.");
                setLocationLoading(false);
            }
        );
    };

    // Get lists based on selection
    const districts = selectedState ? Object.keys(LOCATION_DATA[selectedState] || {}) : [];
    const mandis = (selectedState && selectedDistrict) ? (LOCATION_DATA[selectedState][selectedDistrict] || []) : [];

    return (
        <div className="min-h-screen bg-green-50 flex flex-col items-center justify-center p-6 relative">
            {/* ... language toggle ... */}

            <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8 space-y-8">
                {/* ... header ...  */}

                <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                    {/* Name Input */}
                    <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">
                            {t.nameLabel}
                        </label>
                        <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder={t.namePlaceholder}
                            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-green-500 focus:ring-4 focus:ring-green-100 transition-all outline-none text-base placeholder-gray-400"
                        />
                    </div>

                    {/* Phone Input */}
                    <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">
                            {t.phoneLabel}
                        </label>
                        <input
                            type="tel"
                            value={phoneNumber}
                            onChange={(e) => {
                                const val = e.target.value.replace(/\D/g, '').slice(0, 10);
                                setPhoneNumber(val);
                            }}
                            placeholder={t.phonePlaceholder}
                            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-green-500 focus:ring-4 focus:ring-green-100 transition-all outline-none text-base placeholder-gray-400"
                        />
                    </div>

                    {/* Location Section */}
                    <div className="space-y-4 pt-2">
                        <label className="block text-sm font-bold text-gray-700">
                            {t.locationLabel}
                        </label>

                        {/* Auto-Location Button */}
                        <button
                            type="button"
                            onClick={handleUseCurrentLocation}
                            disabled={locationLoading}
                            className="w-full py-3 px-4 bg-green-50 hover:bg-green-100 text-green-700 border border-green-200 rounded-lg font-bold flex items-center justify-center gap-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {locationLoading ? (
                                <span className="flex items-center gap-2">
                                    <svg className="animate-spin h-5 w-5 text-green-700" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                    </svg>
                                    Detecting...
                                </span>
                            ) : (
                                t.useCurrentLocation
                            )}
                        </button>

                        {/* Divider */}
                        <div className="flex items-center gap-4">
                            <div className="flex-1 h-px bg-gray-200"></div>
                            <span className="text-xs font-semibold text-gray-400 uppercase tracking-widest">{t.orLabel}</span>
                            <div className="flex-1 h-px bg-gray-200"></div>
                        </div>

                        {/* Manual Dropdowns */}
                        <div className="grid grid-cols-1 gap-4">

                            {/* State */}
                            <div className="relative">
                                <select
                                    value={selectedState}
                                    onChange={(e) => {
                                        setSelectedState(e.target.value);
                                        setSelectedDistrict("");
                                        setSelectedMandi("");
                                    }}
                                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-green-500 focus:ring-4 focus:ring-green-100 transition-all outline-none text-base appearance-none bg-white"
                                >
                                    <option value="" disabled>{t.statePlaceholder}</option>
                                    {Object.keys(LOCATION_DATA).map((state) => (
                                        <option key={state} value={state}>{state}</option>
                                    ))}
                                </select>
                                <div className="absolute inset-y-0 right-0 flex items-center px-4 pointer-events-none text-gray-500">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                                </div>
                            </div>

                            {/* District */}
                            <div className="relative">
                                <select
                                    value={selectedDistrict}
                                    onChange={(e) => {
                                        setSelectedDistrict(e.target.value);
                                        setSelectedMandi("");
                                    }}
                                    disabled={!selectedState}
                                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-green-500 focus:ring-4 focus:ring-green-100 transition-all outline-none text-base appearance-none bg-white disabled:bg-gray-100 disabled:text-gray-400"
                                >
                                    <option value="" disabled>{t.districtPlaceholder}</option>
                                    {districts.map((district) => (
                                        <option key={district} value={district}>{district}</option>
                                    ))}
                                </select>
                                <div className="absolute inset-y-0 right-0 flex items-center px-4 pointer-events-none text-gray-500">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                                </div>
                            </div>

                            {/* Mandi */}
                            <div className="relative">
                                <select
                                    value={selectedMandi}
                                    onChange={(e) => setSelectedMandi(e.target.value)}
                                    disabled={!selectedDistrict}
                                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-green-500 focus:ring-4 focus:ring-green-100 transition-all outline-none text-base appearance-none bg-white disabled:bg-gray-100 disabled:text-gray-400"
                                >
                                    <option value="" disabled>{t.mandiPlaceholder}</option>
                                    {mandis.map((mandi) => (
                                        <option key={mandi} value={mandi}>{mandi}</option>
                                    ))}
                                </select>
                                <div className="absolute inset-y-0 right-0 flex items-center px-4 pointer-events-none text-gray-500">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                                </div>
                            </div>

                        </div>
                    </div>


                    {/* Submit Button */}
                    <button className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-4 rounded-xl shadow-lg hover:shadow-xl transition-all transform active:scale-95 text-xl mt-4">
                        {t.submitButton}
                    </button>

                    {/* Trust Badge */}
                    <p className="text-center text-xs text-gray-400 font-medium tracking-wide uppercase">
                        🔒 {t.trustText}
                    </p>
                </form>

                <div className="text-center">
                    <Link href="/" className="text-green-600 hover:text-green-800 font-semibold text-sm transition-colors">
                        {t.backLink}
                    </Link>
                </div>
            </div>
        </div>
    );
}
