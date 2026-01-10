import React from 'react';

const ContactForm = () => {
    return (
        <section className="py-8 bg-white relative overflow-hidden">
            {/* Background Decorations */}
            <div className="absolute top-0 left-0 w-64 h-64 bg-green-50 rounded-br-full -z-10 opacity-60"></div>
            <div className="absolute bottom-0 right-0 w-80 h-80 bg-green-50 rounded-tl-full -z-10 opacity-60"></div>

            <div className="container mx-auto px-4 max-w-4xl relative z-10">
                <div className="text-center mb-10">
                    <span className="inline-block py-1 px-3 rounded-full bg-green-100 text-green-700 text-xs font-bold uppercase tracking-wider mb-3">
                        Get in Touch
                    </span>
                    <h2 className="text-3xl md:text-4xl font-extrabold text-green-950 mb-4">
                        Have a Question?
                    </h2>
                    <p className="text-gray-600 max-w-2xl mx-auto text-lg">
                        Whether you're a farmer needing help with listing or a buyer looking for specific crops, we're here to help.
                    </p>
                </div>

                <div className="bg-white rounded-3xl shadow-xl border border-green-100 p-8 md:p-10">
                    <form className="space-y-6">
                        <div className="grid md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label htmlFor="name" className="text-sm font-bold text-gray-700 ml-1">Full Name</label>
                                <input
                                    type="text"
                                    id="name"
                                    placeholder="Enter your name"
                                    className="w-full px-5 py-3 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all outline-none font-medium text-gray-800"
                                />
                            </div>
                            <div className="space-y-2">
                                <label htmlFor="phone" className="text-sm font-bold text-gray-700 ml-1">Phone Number</label>
                                <input
                                    type="tel"
                                    id="phone"
                                    placeholder="Enter your mobile number"
                                    className="w-full px-5 py-3 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all outline-none font-medium text-gray-800"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label htmlFor="email" className="text-sm font-bold text-gray-700 ml-1">Email Address <span className="text-gray-400 font-normal">(Optional)</span></label>
                            <input
                                type="email"
                                id="email"
                                placeholder="name@example.com"
                                className="w-full px-5 py-3 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all outline-none font-medium text-gray-800"
                            />
                        </div>

                        <div className="space-y-2">
                            <label htmlFor="message" className="text-sm font-bold text-gray-700 ml-1">Your Message</label>
                            <textarea
                                id="message"
                                rows={4}
                                placeholder="How can we help you?"
                                className="w-full px-5 py-3 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all outline-none font-medium text-gray-800 resize-none"
                            ></textarea>
                        </div>

                        <div className="pt-2">
                            <button
                                type="button"
                                className="w-full md:w-auto px-8 py-4 bg-green-600 hover:bg-green-700 text-white font-bold rounded-xl shadow-lg hover:shadow-green-200 hover:-translate-y-1 transition-all flex items-center justify-center gap-2"
                            >
                                Send Message
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </section>
    );
};

export default ContactForm;
