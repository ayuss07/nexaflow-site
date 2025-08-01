
'use client';

import { useState } from 'react';

export default function ContactSection() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 3000);
  };

  return (
    <section id="contact" className="py-20 bg-black text-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Ready to Transform Your Business?</h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Book a 15-minute demo call and see how NexaFlow can automate your operations
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-bold mb-6">What You'll Get:</h3>
                <ul className="space-y-4">
                  {[
                    'Free business automation audit',
                    'Custom solution roadmap',
                    'ROI calculation for your business',
                    'Implementation timeline',
                    'No-obligation consultation'
                  ].map((item, index) => (
                    <li key={index} className="flex items-center">
                      <i className="ri-check-line text-green-400 mr-4 w-5 h-5 flex items-center justify-center"></i>
                      <span className="text-gray-300">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-4">
                <a 
                  href="https://wa.me/917021155499" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-full bg-green-500 text-white px-8 py-4 rounded-full hover:bg-green-600 transition-colors text-lg font-medium flex items-center justify-center whitespace-nowrap cursor-pointer"
                >
                  <i className="ri-whatsapp-fill mr-3 w-6 h-6 flex items-center justify-center"></i>
                  WhatsApp Us Now
                </a>
                <p className="text-center text-sm text-gray-400">
                  +91 7021155499 • Available 24/7
                </p>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-8">
              <form onSubmit={handleSubmit} className="space-y-6" id="demo-booking">
                <div>
                  <h3 className="text-2xl font-bold text-black mb-6">Book Your Demo</h3>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      First Name *
                    </label>
                    <input
                      type="text"
                      name="firstName"
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent text-sm text-black"
                      placeholder="Enter your first name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Last Name *
                    </label>
                    <input
                      type="text"
                      name="lastName"
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent text-sm text-black"
                      placeholder="Enter your last name"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Business Email *
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent text-sm text-black"
                    placeholder="you@company.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Company Name *
                  </label>
                  <input
                    type="text"
                    name="company"
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent text-sm text-black"
                    placeholder="Your Company Name"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent text-sm text-black"
                    placeholder="+91 98765 43210"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    What's your biggest challenge?
                  </label>
                  <textarea
                    name="challenge"
                    rows={3}
                    maxLength={500}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent text-sm text-black resize-none"
                    placeholder="Tell us about your current workflow challenges... (Max 500 characters)"
                  ></textarea>
                </div>

                {isSubmitted ? (
                  <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded-lg">
                    <div className="flex items-center">
                      <i className="ri-check-circle-fill mr-3 w-5 h-5 flex items-center justify-center"></i>
                      <span>Demo booked successfully! We'll contact you within 24 hours.</span>
                    </div>
                  </div>
                ) : (
                  <button
                    type="submit"
                    className="w-full bg-black text-white px-8 py-4 rounded-full hover:bg-gray-800 transition-colors text-lg font-medium whitespace-nowrap cursor-pointer"
                  >
                    Book 15-Minute Demo
                  </button>
                )}

                <p className="text-xs text-gray-500 text-center">
                  By submitting, you agree to our privacy policy. No spam, ever.
                </p>
              </form>

              <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                <p className="text-xs text-gray-600 text-center">
                  <strong>Need help?</strong> Contact Aayush directly:<br/>
                  📧 aayush.rajesh.sinha@gmail.com<br/>
                  📱 +91 7021155499
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
