
'use client';

export default function ServicesSection() {
  const services = [
    {
      icon: 'ri-layout-line',
      title: 'Business Website Design',
      description: 'Custom, conversion-focused websites that represent your brand professionally',
      features: ['Responsive Design', 'SEO Optimized', 'Fast Loading', 'Mobile-First']
    },
    {
      icon: 'ri-whatsapp-line',
      title: 'WhatsApp Chatbot (non-API)',
      description: 'Intelligent chatbots that handle customer inquiries 24/7 without human intervention',
      features: ['24/7 Support', 'Lead Qualification', 'Auto Responses', 'Multi-language']
    },
    {
      icon: 'ri-add-circle-line',
      title: 'Add-Ons Available',
      description: 'Powerful extensions to supercharge your automation capabilities',
      features: ['AI Receptionist', 'Notion Dashboard', 'API Integration', 'Analytics']
    }
  ];

  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-black mb-4">Core Services</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Everything you need to automate your business operations and scale efficiently
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {services.slice(0, 2).map((service, index) => (
            <div key={index} className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 group">
              <div className="w-16 h-16 bg-black rounded-2xl flex items-center justify-center mb-6 group-hover:bg-gray-800 transition-colors">
                <i className={`${service.icon} text-2xl text-white w-8 h-8 flex items-center justify-center`}></i>
              </div>
              <h3 className="text-2xl font-bold text-black mb-4">{service.title}</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">{service.description}</p>
              <ul className="space-y-2">
                {service.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center text-gray-700">
                    <i className="ri-check-line text-green-500 mr-3 w-4 h-4 flex items-center justify-center"></i>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
          
          <div className="bg-gradient-to-br from-black to-gray-800 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 text-white">
            <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mb-6">
              <i className="ri-add-circle-line text-2xl text-black w-8 h-8 flex items-center justify-center"></i>
            </div>
            <h3 className="text-2xl font-bold mb-4">Add-Ons Available</h3>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Powerful extensions to supercharge your automation capabilities
            </p>
            <ul className="space-y-2 mb-8">
              {services[2].features.map((feature, featureIndex) => (
                <li key={featureIndex} className="flex items-center text-gray-300">
                  <i className="ri-check-line text-green-400 mr-3 w-4 h-4 flex items-center justify-center"></i>
                  {feature}
                </li>
              ))}
            </ul>
            <button className="w-full bg-white text-black px-6 py-3 rounded-full hover:bg-gray-100 transition-colors font-medium whitespace-nowrap cursor-pointer">
              Upgrade with Add-Ons →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
