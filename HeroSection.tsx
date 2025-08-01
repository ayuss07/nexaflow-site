
'use client';

import { useState, useEffect } from 'react';

export default function HeroSection() {
  const [currentStep, setCurrentStep] = useState(0);
  const automationSteps = ['Email', 'WhatsApp', 'Lead', 'Dashboard'];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStep((prev) => (prev + 1) % automationSteps.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const scrollToDemo = () => {
    const demoSection = document.getElementById('contact');
    if (demoSection) {
      demoSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="min-h-screen bg-white flex items-center pt-20">
      <div 
        className="w-full bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://readdy.ai/api/search-image?query=Modern%20minimalist%20tech%20automation%20workspace%20with%20clean%20white%20background%2C%20flowing%20data%20streams%2C%20geometric%20patterns%2C%20professional%20business%20environment%2C%20monochrome%20design%20elements%2C%20subtle%20technological%20interfaces%2C%20clean%20architecture%2C%20digital%20transformation%20concept&width=1920&height=1080&seq=nexaflow-hero-bg&orientation=landscape')`
        }}
      >
        <div className="bg-white/95 backdrop-blur-sm">
          <div className="container mx-auto px-6 py-20">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-8">
                <div>
                  <h1 className="text-6xl font-bold text-black mb-6">
                    NexaFlow
                  </h1>
                  <p className="text-2xl text-gray-600 mb-8 leading-relaxed">
                    Automate Work. Scale Business. Save Time.
                  </p>
                  <p className="text-lg text-gray-500 mb-10">
                    Transform your business with intelligent automation that works 24/7. 
                    From WhatsApp chatbots to AI receptionists, we build the systems that 
                    scale your success.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                  <button 
                    onClick={scrollToDemo}
                    className="bg-black text-white px-8 py-4 rounded-full hover:bg-gray-800 transition-all duration-300 text-lg font-medium whitespace-nowrap cursor-pointer"
                  >
                    Get a Free Demo
                  </button>
                  <button className="border-2 border-black text-black px-8 py-4 rounded-full hover:bg-black hover:text-white transition-all duration-300 text-lg font-medium whitespace-nowrap cursor-pointer">
                    View Our Work
                  </button>
                </div>

                <div className="pt-8">
                  <p className="text-sm text-gray-400 mb-4">AUTOMATION FLOW</p>
                  <div className="flex items-center space-x-4">
                    {automationSteps.map((step, index) => (
                      <div key={step} className="flex items-center">
                        <div className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-500 ${
                          index <= currentStep 
                            ? 'bg-black text-white' 
                            : 'bg-gray-100 text-gray-400'
                        }`}>
                          <i className={`ri-${
                            index === 0 ? 'mail-line' :
                            index === 1 ? 'whatsapp-line' :
                            index === 2 ? 'user-line' : 'dashboard-line'
                          } text-lg w-6 h-6 flex items-center justify-center`}></i>
                        </div>
                        {index < automationSteps.length - 1 && (
                          <div className={`w-8 h-0.5 mx-2 transition-all duration-500 ${
                            index < currentStep ? 'bg-black' : 'bg-gray-200'
                          }`}></div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="relative">
                <img
                  src="https://readdy.ai/api/search-image?query=Modern%20tech%20automation%20dashboard%20interface%20showing%20automated%20workflows%2C%20clean%20minimalist%20design%2C%20WhatsApp%20integration%2C%20lead%20management%20system%2C%20business%20process%20automation%2C%20monochrome%20color%20scheme%20with%20subtle%20technology%20elements%2C%20professional%20interface%20design&width=600&height=500&seq=nexaflow-hero-image&orientation=landscape"
                  alt="NexaFlow Automation Dashboard"
                  className="w-full h-auto rounded-2xl shadow-2xl object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/10 to-transparent rounded-2xl"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
