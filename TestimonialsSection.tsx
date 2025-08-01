
'use client';

export default function TestimonialsSection() {
  const testimonials = [
    {
      name: 'Sarah Chen',
      role: 'CEO, TechStart Solutions',
      image: 'https://readdy.ai/api/search-image?query=Professional%20businesswoman%20headshot%2C%20confident%20female%20executive%2C%20clean%20background%2C%20professional%20portrait%20photography%2C%20modern%20business%20leader%2C%20approachable%20smile%2C%20corporate%20professional%20style&width=400&height=400&seq=sarah-chen&orientation=squarish',
      quote: "NexaFlow saved us 20+ hours per month and helped us scale without hiring more staff. The automation is so seamless, our clients don't even realize they're talking to a bot initially.",
      company: 'Tech Startup'
    },
    {
      name: 'Marcus Rodriguez',
      role: 'Founder, Elite Consulting',
      image: 'https://readdy.ai/api/search-image?query=Professional%20businessman%20headshot%2C%20confident%20male%20executive%2C%20clean%20background%2C%20professional%20portrait%20photography%2C%20modern%20business%20consultant%2C%20friendly%20expression%2C%20corporate%20professional%20style&width=400&height=400&seq=marcus-rodriguez&orientation=squarish',
      quote: "Our clients compliment our bot more than our real receptionist! The AI is incredibly natural and has improved our customer experience dramatically.",
      company: 'Business Consulting'
    },
    {
      name: 'Priya Sharma',
      role: 'Director, GrowthCo',
      image: 'https://readdy.ai/api/search-image?query=Professional%20Indian%20businesswoman%20headshot%2C%20confident%20female%20entrepreneur%2C%20clean%20background%2C%20professional%20portrait%20photography%2C%20modern%20business%20director%2C%20warm%20smile%2C%20corporate%20professional%20style&width=400&height=400&seq=priya-sharma&orientation=squarish',
      quote: "My leads doubled after automating WhatsApp. The integration with our CRM is flawless, and we never miss a potential customer anymore.",
      company: 'Marketing Agency'
    }
  ];

  return (
    <section id="testimonials" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-black mb-4">What Our Clients Say</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Real results from real businesses who transformed their operations with NexaFlow
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-gray-50 rounded-2xl p-8 hover:bg-gray-100 transition-colors duration-300">
              <div className="flex items-center mb-6">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-16 h-16 rounded-full object-top mr-4"
                />
                <div>
                  <h4 className="font-bold text-black">{testimonial.name}</h4>
                  <p className="text-gray-600 text-sm">{testimonial.role}</p>
                  <p className="text-gray-500 text-xs">{testimonial.company}</p>
                </div>
              </div>
              
              <div className="mb-4">
                <div className="flex text-black mb-3">
                  {[...Array(5)].map((_, i) => (
                    <i key={i} className="ri-star-fill text-lg w-5 h-5 flex items-center justify-center"></i>
                  ))}
                </div>
                <blockquote className="text-gray-700 italic leading-relaxed">
                  "{testimonial.quote}"
                </blockquote>
              </div>

              <div className="flex justify-between items-center text-xs text-gray-500">
                <span>Verified Client</span>
                <i className="ri-verified-badge-fill text-green-500 w-4 h-4 flex items-center justify-center"></i>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-gray-600 mb-6">Join 100+ businesses already using NexaFlow</p>
          <div className="flex justify-center items-center space-x-8 opacity-60">
            <div className="text-2xl font-bold text-gray-400">Microsoft</div>
            <div className="text-2xl font-bold text-gray-400">Shopify</div>
            <div className="text-2xl font-bold text-gray-400">Stripe</div>
            <div className="text-2xl font-bold text-gray-400">Notion</div>
          </div>
        </div>
      </div>
    </section>
  );
}
