
export default function PrivacyPolicy() {
    return (
        <div className="bg-white min-h-screen pt-40 pb-16 px-4 md:px-6">
            <div className="max-w-3xl mx-auto prose prose-green prose-lg">
                <h1 className="text-center font-black text-3xl md:text-4xl text-gray-900 mb-8">Privacy Policy</h1>
                <p className="text-gray-500 text-center mb-12">Last Updated: January 12, 2026</p>

                <div className="space-y-8">
                    <section>
                        <h2 className="text-xl font-bold text-gray-900 mb-3">1. Information We Collect</h2>
                        <p className="text-gray-600 text-base leading-relaxed">
                            We collect information you provide directly to us, such as when you create or modify your account, request on-demand services, contact customer support, or otherwise communicate with us. This information may include: name, email, phone number, postal address, profile picture, payment method, items requested (for delivery services), delivery notes, and other information you choose to provide.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-gray-900 mb-3">2. How We Use Your Information</h2>
                        <ul className="list-disc pl-5 text-gray-600 space-y-2">
                            <li>To provide, maintain, and improve our services.</li>
                            <li>To process payments and facilitate transactions.</li>
                            <li>To ensure safety and verification of farmers and buyers.</li>
                            <li>To send you updates, security alerts, and support messages.</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-gray-900 mb-3">3. Sharing of Information</h2>
                        <p className="text-gray-600 text-base leading-relaxed">
                            We may share the information we collect about you as described in this Statement or as described at the time of collection or sharing, including as follows:
                        </p>
                        <ul className="list-disc pl-5 text-gray-600 space-y-2 mt-2">
                            <li>With third party service providers to enable them to provide the Services we request.</li>
                            <li>With the general public if you submit content in a public forum, such as blog comments, social media posts, or other features of our Services that are viewable by the general public.</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-gray-900 mb-3">4. Security</h2>
                        <p className="text-gray-600 text-base leading-relaxed">
                            SmartFasal takes reasonable measures to help protect information about you from loss, theft, misuse and unauthorized access, disclosure, alteration and destruction.
                        </p>
                    </section>
                </div>
            </div>
        </div>
    );
}
