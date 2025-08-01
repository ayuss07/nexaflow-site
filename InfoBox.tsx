
'use client';

import { useState } from 'react';

export default function InfoBox() {
  const [expandedService, setExpandedService] = useState<number | null>(null);

  const services = [
    {
      id: 1,
      title: "Business Website",
      headline: "Your 24/7 Sales Machine",
      image: "Black and white minimalistic illustration of a clean laptop mockup showing a simple business website interface with contact form, elegant lines, lots of white space, modern flat design, no colors, no gradients, ultra clean professional tech style",
      benefits: [
        "Builds trust & credibility instantly",
        "Converts traffic into leads with embedded forms", 
        "SEO-ready = more visibility without ads",
        "Optimized for mobile users",
        "Tracks user behavior with heatmaps"
      ],
      roi: "Clients see 3x higher conversion than with social profiles alone",
      saved: "₹25,000+ saved vs hiring a full-time developer"
    },
    {
      id: 2,
      title: "WhatsApp Chatbot (Non-API)",
      headline: "Respond Instantly. Close Faster.",
      image: "Black and white minimalistic illustration of a sleek phone screen showing automated WhatsApp chat interface with chatbot icon, clean message bubbles, elegant lines, lots of white space, modern flat design, no colors, no gradients, ultra clean tech style",
      benefits: [
        "Replies to inquiries instantly (no delay = no drop-offs)",
        "Sends pricing, catalogs, or appointment links automatically",
        "Keeps leads warm without needing you",
        "Can handle 30–50 inquiries/day"
      ],
      roi: "Helps businesses convert 2x more leads through fast follow-ups",
      saved: "₹12,000/month saved on human agents"
    },
    {
      id: 3,
      title: "AI Receptionist",
      headline: "Your Smart Assistant That Never Sleeps",
      image: "Black and white minimalistic illustration of a headset with robot icon handling calls and messages, calendar popup window, clean lines, lots of white space, modern flat design, no colors, no gradients, ultra clean professional tech style",
      label: "HOT",
      benefits: [
        "Handles calls, WhatsApp, and queries when you're busy or offline",
        "Sends summaries, follow-up messages, and books appointments",
        "Can redirect queries based on category (sales, support, feedback)",
        "10x faster than human delegation"
      ],
      roi: "Adds ₹25,000–₹80,000/month in recovered missed leads",
      saved: "20–30 hours/month"
    },
    {
      id: 4,
      title: "Notion Dashboard",
      headline: "One Command Center to Run It All",
      image: "Black and white minimalistic illustration of a clean workspace interface with checklist, calendar widget, finance graph, and client name cards, elegant lines, lots of white space, modern flat design, no colors, no gradients, ultra clean tech style",
      benefits: [
        "Track every inquiry, follow-up, conversion",
        "Manage tasks, employees, income—all in one place",
        "Fully automated lead capture from chatbot to Notion",
        "No SaaS fees. Yours forever"
      ],
      roi: "Prevents lead leakage, improves management accuracy",
      saved: "₹3,000/month saved on CRM tools"
    },
    {
      id: 5,
      title: "WhatsApp API Chatbot",
      headline: "Advanced Conversations. Verified Results.",
      image: "Black and white minimalistic illustration of a verified business WhatsApp account with green checkmark, smart response flow diagram, chatbot logic flowchart, clean lines, lots of white space, modern flat design, no colors except green tick, ultra clean tech style",
      label: "MOST BOUGHT",
      benefits: [
        "Green tick = higher trust = more sales",
        "Smart message flows based on user inputs",
        "Personalized auto-replies for products, services, delivery",
        "Payment, order status, appointment reminders — all via chat"
      ],
      roi: "Increases sales by 30–70% on existing audience",
      saved: "₹15,000+/month saved vs support team"
    },
    {
      id: 6,
      title: "Automation Pack",
      headline: "Your Business on Autopilot",
      image: "Black and white minimalistic illustration of a clean flowchart showing integration between website icon, WhatsApp icon, Notion icon, and email icon connected with arrows, elegant lines, lots of white space, modern flat design, no colors, ultra clean tech style",
      benefits: [
        "Connects all tools (WhatsApp + Notion + Email + CRM)",
        "Lead comes in → Response sent → Data stored → Reminder added",
        "Works silently, 24/7, without errors"
      ],
      roi: "Saves 10–15 hours/week in manual tasks",
      saved: "Scalability: Lets 1 person handle 10x the load"
    },
    {
      id: 7,
      title: "Lead Tracking + Heatmaps",
      headline: "See What Works. Ditch What Doesn't.",
      image: "Black and white minimalistic illustration of a website mockup with heatmap overlay dots and a clean bar graph dashboard showing analytics, elegant lines, lots of white space, modern flat design, no colors, no gradients, ultra clean tech style",
      benefits: [
        "Shows where users click, scroll, and drop off",
        "Tracks how many leads come from which buttons/pages",
        "Identifies high-converting elements vs poor performers",
        "A/B test different layouts and messaging"
      ],
      roi: "Improves conversion rates by 40–80% through data insights",
      saved: "₹8,000/month saved on analytics tools"
    }
  ];

  return (
    <section className="py-20 relative overflow-hidden">
      {/* Smooth gradient background with no sharp corners */}
      <div className="absolute inset-0">
        <div className="w-full h-full bg-gradient-to-br from-black via-gray-900 to-black">
          <div className="absolute inset-0 bg-gradient-radial from-gray-800/30 via-transparent to-transparent"></div>
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-gray-700/10 to-transparent"></div>
        </div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-white mb-6">
            How Does It Help Our Clients?
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Discover how our automation solutions transform businesses and deliver measurable results
          </p>
        </div>

        <div className="max-w-7xl mx-auto space-y-16">
          {services.map((service, index) => (
            <div
              key={service.id}
              className={`flex items-center gap-12 ${
                index % 2 === 1 ? 'flex-row-reverse' : ''
              }`}
            >
              {/* Image */}
              <div className="w-1/2">
                <div className="relative group">
                  {service.label && (
                    <div className={`absolute top-4 left-4 z-10 px-3 py-1 text-xs font-bold rounded-full ${
                      service.label === 'HOT' ? 'bg-red-500 text-white' : 'bg-green-500 text-white'
                    }`}>
                      {service.label}
                    </div>
                  )}
                  <img
                    src={`https://readdy.ai/api/search-image?query=$%7Bservice.image%7D&width=600&height=400&seq=service-minimal-${service.id}-bw&orientation=landscape`}
                    alt={service.title}
                    className="w-full h-80 object-cover rounded-3xl shadow-2xl group-hover:shadow-white/10 transition-all duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent rounded-3xl"></div>
                </div>
              </div>

              {/* Content */}
              <div className="w-1/2 space-y-6">
                <div>
                  <h3 className="text-3xl font-bold text-white mb-2">
                    {service.title}
                  </h3>
                  <h4 className="text-xl text-gray-300 font-medium mb-6">
                    {service.headline}
                  </h4>
                </div>

                <div className="space-y-4">
                  <h5 className="text-lg font-semibold text-white">Key Benefits:</h5>
                  <ul className="space-y-3">
                    {service.benefits.map((benefit, idx) => (
                      <li key={idx} className="flex items-start">
                        <i className="ri-check-line text-green-400 text-lg mr-3 mt-1 w-5 h-5 flex items-center justify-center"></i>
                        <span className="text-gray-300">{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-gray-800/50 p-6 rounded-2xl border border-gray-700/50">
                  <div className="grid grid-cols-1 gap-4">
                    <div>
                      <p className="text-sm text-gray-400 mb-1">ROI IMPACT</p>
                      <p className="text-white font-medium">{service.roi}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-400 mb-1">COST SAVINGS</p>
                      <p className="text-green-400 font-medium">{service.saved}</p>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => setExpandedService(expandedService === service.id ? null : service.id)}
                  className="text-white hover:text-gray-300 flex items-center gap-2 transition-colors cursor-pointer"
                >
                  <span>Learn More</span>
                  <i className={`ri-arrow-${expandedService === service.id ? 'up' : 'down'}-line w-4 h-4 flex items-center justify-center`}></i>
                </button>

                {expandedService === service.id && (
                  <div className="bg-gray-900/50 p-6 rounded-2xl border border-gray-700/30 animate-fade-in">
                    <p className="text-gray-300 leading-relaxed">
                      This automation solution integrates seamlessly with your existing business processes, 
                      providing immediate value through reduced manual work and increased efficiency. 
                      Our clients typically see results within the first week of implementation.
                    </p>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-16">
          <button 
            onClick={() => {
              const contactSection = document.getElementById('contact');
              if (contactSection) {
                contactSection.scrollIntoView({ behavior: 'smooth' });
              }
            }}
            className="bg-white text-black px-10 py-4 rounded-full hover:bg-gray-100 transition-all duration-300 text-lg font-medium shadow-lg whitespace-nowrap cursor-pointer"
          >
            Start Your Transformation
          </button>
        </div>
      </div>

      <style jsx>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fade-in 0.3s ease-out;
        }
        .bg-gradient-radial {
          background: radial-gradient(circle at center, var(--tw-gradient-stops));
        }
      `}</style>
    </section>
  );
}
