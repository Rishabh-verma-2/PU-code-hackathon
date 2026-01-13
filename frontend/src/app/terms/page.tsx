
export default function TermsOfService() {
    return (
        <div className="bg-white min-h-screen pt-40 pb-16 px-4 md:px-6">
            <div className="max-w-3xl mx-auto prose prose-green prose-lg">
                <h1 className="text-center font-black text-3xl md:text-4xl text-gray-900 mb-8">Terms of Service</h1>
                <p className="text-gray-500 text-center mb-12">Last Updated: January 12, 2026</p>

                <div className="space-y-8">
                    <section>
                        <h2 className="text-xl font-bold text-gray-900 mb-3">1. Acceptance of Terms</h2>
                        <p className="text-gray-600 text-base leading-relaxed">
                            By accessing or using the SmartFasal platform, you agree to be bound by these Terms of Service and our Privacy Policy. If you do not agree to these terms, please do not use our Services.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-gray-900 mb-3">2. User Accounts</h2>
                        <p className="text-gray-600 text-base leading-relaxed">
                            To access certain features of the Service, you must register for an account. You are responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account. You agree to immediately notify SmartFasal of any unauthorized use of your account.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-gray-900 mb-3">3. Marketplace Rules</h2>
                        <ul className="list-disc pl-5 text-gray-600 space-y-2">
                            <li>All crop listings must be accurate and truthful.</li>
                            <li>Users must adhere to fair trading practices.</li>
                            <li>Prohibited items include illegal substances or misrepresented goods.</li>
                            <li>SmartFasal reserves the right to remove any listing at its discretion.</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-gray-900 mb-3">4. Limitation of Liability</h2>
                        <p className="text-gray-600 text-base leading-relaxed">
                            SmartFasal is a facilitator and is not a party to any transaction between buyers and sellers. We are not liable for any disputes, losses, or damages arising from transactions on the platform.
                        </p>
                    </section>
                </div>
            </div>
        </div>
    );
}
