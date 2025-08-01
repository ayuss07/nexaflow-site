
'use client';

import { useState } from 'react';

export default function AddOnsSection() {
  const [expandedCard, setExpandedCard] = useState<number | null>(null);

  const addons = [
    {
      icon: 'ri-robot-line',
      title: 'AI Receptionist',
      price: '₹11,999',
      shortDesc: 'Intelligent virtual receptionist for your business',
      longDesc: 'Advanced AI-powered receptionist that handles calls, schedules appointments, and manages customer inquiries with human-like conversation abilities.',
      image: 'Professional AI receptionist interface showing intelligent call handling system, appointment scheduling dashboard, voice recognition technology, modern business communication center with sleek design and automated customer service features',
      benefits: [
        '24/7 availability - never miss a call',
        'Reduces staffing costs by 70%',
        'Handles multiple calls simultaneously',
        'Integrates with your calendar system',
        'Supports multiple languages'
      ],
      timesSaved: '15+ hours/week',
      automationLevel: 'Fully automated call handling'
    },
    {
      icon: 'ri-dashboard-line',
      title: 'Notion Business Dashboard',
      price: '₹7,999',
      shortDesc: 'Complete business overview in one place',
      longDesc: 'Custom Notion workspace that centralizes your leads, projects, tasks, and analytics in a beautifully organized dashboard.',
      image: 'Clean organized Notion workspace interface displaying comprehensive business dashboard with lead tracking boards, project management kanban, financial analytics, team collaboration tools, and real-time metrics in a professional layout',
      benefits: [
        'Real-time business metrics',
        'Automated lead tracking',
        'Project management integration',
        'Team collaboration tools',
        'Custom reporting system'
      ],
      timesSaved: '10+ hours/week',
      automationLevel: 'Automated data collection and reporting'
    },
    {
      icon: 'ri-whatsapp-fill',
      title: 'WhatsApp API Setup',
      price: '₹6,499',
      shortDesc: 'Advanced WhatsApp business integration',
      longDesc: 'Professional WhatsApp Business API setup with advanced features like bulk messaging, automation, and CRM integration.',
      image: 'WhatsApp Business API dashboard interface showing clean API configuration panel, message automation settings, webhook configurations, green verification badge, bulk messaging tools, and professional business messaging features',
      benefits: [
        'Bulk messaging capabilities',
        'Advanced automation workflows',
        'CRM integration',
        'Message templates approval',
        'Analytics and reporting'
      ],
      timesSaved: '8+ hours/week',
      automationLevel: 'Advanced WhatsApp automation'
    },
    {
      icon: 'ri-settings-line',
      title: 'Automation Pack',
      price: '₹6,999',
      shortDesc: 'Complete workflow automation suite',
      longDesc: 'Comprehensive automation package that connects your tools and creates seamless workflows across your entire business.',
      image: 'Complex automation workflow diagram showing interconnected business tools, data flow between platforms, automated processes, integration hubs, workflow optimization charts, and comprehensive business automation system architecture',
      benefits: [
        'Cross-platform integrations',
        'Automated data sync',
        'Workflow optimization',
        'Process documentation',
        'Performance monitoring'
      ],
      timesSaved: '12+ hours/week',
      automationLevel: 'Multi-platform workflow automation'
    },
    {
      icon: 'ri-line-chart-line',
      title: 'Lead Tracking & Heatmaps',
      price: '₹5,999',
      shortDesc: 'Advanced analytics and visitor insights',
      longDesc: 'Comprehensive tracking system with heatmaps, lead scoring, and detailed analytics to optimize your conversion funnel.',
      image: 'Advanced analytics dashboard displaying colorful website heatmaps, visitor behavior tracking, lead scoring metrics, conversion funnel analysis, A/B testing results, and comprehensive performance analytics with professional data visualization',
      benefits: [
        'Real-time lead tracking',
        'Visitor behavior heatmaps',
        'Conversion funnel analysis',
        'A/B testing capabilities',
        'ROI performance reports'
      ],
      timesSaved: '6+ hours/week',
      automationLevel: 'Automated analytics and insights'
    }
  ];

  const toggleCard = (index: number) => {
    setExpandedCard(expandedCard === index ? null : index);
  };

  return (
    <section id="addons" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-black mb-4">Premium Add-Ons</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Supercharge your automation with these powerful extensions designed to scale your business
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {addons.map((addon, index) => (
            <div
              key={index}
              className={`bg-white border-2 border-gray-100 rounded-2xl overflow-hidden cursor-pointer transition-all duration-300 hover:border-black hover:shadow-xl ${
                expandedCard === index ? 'border-black shadow-xl scale-105' : ''
              }`}
              onClick={() => toggleCard(index)}
            >
              {/* Image */}
              <div className="h-48 w-full overflow-hidden">
                <img
                  src={`https://readdy.ai/api/search-image?query=$%7Baddon.image%7D&width=400&height=300&seq=addon-${index}&orientation=landscape`}
                  alt={addon.title}
                  className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-300"
                />
              </div>

              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 bg-black rounded-xl flex items-center justify-center">
                    <i className={`${addon.icon} text-xl text-white w-6 h-6 flex items-center justify-center`}></i>
                  </div>
                  <span className="text-2xl font-bold text-black">{addon.price}</span>
                </div>

                <h3 className="text-xl font-bold text-black mb-2">{addon.title}</h3>
                <p className="text-gray-600 mb-4">{addon.shortDesc}</p>

                {expandedCard === index && (
                  <div className="space-y-4 border-t border-gray-100 pt-4">
                    <p className="text-gray-700 leading-relaxed">{addon.longDesc}</p>

                    <div className="bg-gray-50 rounded-lg p-4">
                      <h4 className="font-semibold text-black mb-2">Key Benefits:</h4>
                      <ul className="space-y-1">
                        {addon.benefits.map((benefit, benefitIndex) => (
                          <li key={benefitIndex} className="flex items-start text-sm text-gray-700">
                            <i className="ri-check-line text-green-500 mr-2 mt-0.5 w-3 h-3 flex items-center justify-center"></i>
                            {benefit}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex justify-between items-center bg-black text-white rounded-lg p-3">
                      <div>
                        <p className="text-xs text-gray-300">Time Saved</p>
                        <p className="font-semibold">{addon.timesSaved}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-xs text-gray-300">Automation Level</p>
                        <p className="font-semibold text-sm">{addon.automationLevel}</p>
                      </div>
                    </div>

                    <button className="w-full bg-black text-white py-3 rounded-full hover:bg-gray-800 transition-colors font-medium whitespace-nowrap">
                      Add to Package
                    </button>
                  </div>
                )}

                <div className="flex items-center justify-center mt-4 text-gray-400">
                  <i className={`${expandedCard === index ? 'ri-arrow-up-line' : 'ri-arrow-down-line'} w-5 h-5 flex items-center justify-center`}></i>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
