
'use client';

import Link from 'next/link';

export default function Header() {
  const scrollToDemo = () => {
    const demoSection = document.getElementById('contact');
    if (demoSection) {
      demoSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="bg-white border-b border-gray-100 fixed w-full top-0 z-50">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <h1 className="text-2xl font-['Pacifico'] text-black">NexaFlow</h1>
          </div>
          
          <nav className="hidden md:flex items-center space-x-8">
            <Link href="#services" className="text-gray-700 hover:text-black transition-colors cursor-pointer">
              Services
            </Link>
            <Link href="#addons" className="text-gray-700 hover:text-black transition-colors cursor-pointer">
              Add-Ons
            </Link>
            <Link href="#testimonials" className="text-gray-700 hover:text-black transition-colors cursor-pointer">
              Testimonials
            </Link>
            <Link href="#contact" className="text-gray-700 hover:text-black transition-colors cursor-pointer">
              Contact
            </Link>
          </nav>

          <button 
            onClick={scrollToDemo}
            className="bg-black text-white px-6 py-2 rounded-full hover:bg-gray-800 transition-colors whitespace-nowrap cursor-pointer"
          >
            Get Demo
          </button>
        </div>
      </div>
    </header>
  );
}
