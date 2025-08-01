
'use client';

import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200">
      <div className="container mx-auto px-6 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <h3 className="text-2xl font-['Pacifico'] text-black mb-4">NexaFlow</h3>
            <p className="text-gray-600 mb-6 max-w-md">
              Automate your business operations with intelligent solutions that scale. 
              From WhatsApp chatbots to AI receptionists, we build the systems that 
              power your growth.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 bg-black text-white rounded-full flex items-center justify-center hover:bg-gray-800 transition-colors cursor-pointer">
                <i className="ri-linkedin-fill w-5 h-5 flex items-center justify-center"></i>
              </a>
              <a href="#" className="w-10 h-10 bg-black text-white rounded-full flex items-center justify-center hover:bg-gray-800 transition-colors cursor-pointer">
                <i className="ri-twitter-fill w-5 h-5 flex items-center justify-center"></i>
              </a>
              <a href="#" className="w-10 h-10 bg-black text-white rounded-full flex items-center justify-center hover:bg-gray-800 transition-colors cursor-pointer">
                <i className="ri-instagram-fill w-5 h-5 flex items-center justify-center"></i>
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-black mb-4">Services</h4>
            <ul className="space-y-2">
              <li><Link href="#services" className="text-gray-600 hover:text-black transition-colors cursor-pointer">Website Design</Link></li>
              <li><Link href="#services" className="text-gray-600 hover:text-black transition-colors cursor-pointer">WhatsApp Chatbot</Link></li>
              <li><Link href="#addons" className="text-gray-600 hover:text-black transition-colors cursor-pointer">AI Receptionist</Link></li>
              <li><Link href="#addons" className="text-gray-600 hover:text-black transition-colors cursor-pointer">Notion Dashboard</Link></li>
              <li><Link href="#addons" className="text-gray-600 hover:text-black transition-colors cursor-pointer">Lead Tracking</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-black mb-4">Company</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-600 hover:text-black transition-colors cursor-pointer">About Us</a></li>
              <li><a href="#" className="text-gray-600 hover:text-black transition-colors cursor-pointer">Case Studies</a></li>
              <li><Link href="#testimonials" className="text-gray-600 hover:text-black transition-colors cursor-pointer">Testimonials</Link></li>
              <li><a href="#" className="text-gray-600 hover:text-black transition-colors cursor-pointer">Blog</a></li>
              <li><Link href="#contact" className="text-gray-600 hover:text-black transition-colors cursor-pointer">Contact</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-200 pt-8 mt-8">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <p className="text-gray-600 text-sm">
              © 2024 NexaFlow. All rights reserved. Built with ❤️ by NexaFlow
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="text-gray-600 hover:text-black text-sm transition-colors cursor-pointer">Privacy Policy</a>
              <a href="#" className="text-gray-600 hover:text-black text-sm transition-colors cursor-pointer">Terms of Service</a>
              <a href="#" className="text-gray-600 hover:text-black text-sm transition-colors cursor-pointer">Cookie Policy</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
