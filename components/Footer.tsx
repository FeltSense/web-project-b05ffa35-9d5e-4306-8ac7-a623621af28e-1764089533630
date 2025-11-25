import React from 'react';
import { Flame, Instagram, Twitter, Facebook, Youtube, Mail, MapPin, Phone } from 'lucide-react';

export default function Footer() {
  const navigation = [
    {
      title: 'Platform',
      links: [
        { name: 'How It Works', href: '#services' },
        { name: 'Features', href: '#services' },
        { name: 'Pricing', href: '#pricing' },
        { name: 'Testimonials', href: '#testimonials' }
      ]
    },
    {
      title: 'Company',
      links: [
        { name: 'About Us', href: '#contact' },
        { name: 'Careers', href: '#contact' },
        { name: 'Press Kit', href: '#contact' },
        { name: 'Contact', href: '#contact' }
      ]
    },
    {
      title: 'Resources',
      links: [
        { name: 'Blog', href: '#contact' },
        { name: 'Help Center', href: '#contact' },
        { name: 'Community', href: '#contact' },
        { name: 'Safety Tips', href: '#contact' }
      ]
    },
    {
      title: 'Legal',
      links: [
        { name: 'Privacy Policy', href: '#contact' },
        { name: 'Terms of Service', href: '#contact' },
        { name: 'Cookie Policy', href: '#contact' },
        { name: 'Guidelines', href: '#contact' }
      ]
    }
  ];

  const socialLinks = [
    { icon: Instagram, href: '#', label: 'Instagram', color: 'hover:text-pink-500' },
    { icon: Twitter, href: '#', label: 'Twitter', color: 'hover:text-cyan-400' },
    { icon: Facebook, href: '#', label: 'Facebook', color: 'hover:text-blue-500' },
    { icon: Youtube, href: '#', label: 'YouTube', color: 'hover:text-red-500' }
  ];

  const contactInfo = [
    { icon: Mail, text: 'hello@hotornot.com' },
    { icon: Phone, text: '+1 (555) 123-4567' },
    { icon: MapPin, text: 'San Francisco, CA' }
  ];

  return (
    <footer className="bg-slate-950 text-white relative overflow-hidden">
      {/* Gradient Accent Line */}
      <div className="h-1 bg-gradient-to-r from-pink-600 via-rose-500 to-cyan-500"></div>
      
      {/* Background Glow Effects */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-pink-600/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl"></div>

      <div className="relative max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Main Footer Content */}
        <div className="py-16 md:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            {/* Brand Section */}
            <div className="lg:col-span-4">
              <a href="#" className="inline-flex items-center gap-3 group mb-6">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-pink-600 to-rose-600 rounded-xl blur-lg opacity-50 group-hover:opacity-75 transition-opacity duration-300"></div>
                  <div className="relative bg-gradient-to-br from-pink-600 to-rose-600 p-2.5 rounded-xl">
                    <Flame className="w-7 h-7 text-white" />
                  </div>
                </div>
                <span className="text-2xl font-bold tracking-tight" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                  Hot or Not
                </span>
              </a>
              
              <p className="text-slate-400 leading-relaxed mb-8 max-w-sm" style={{ fontFamily: 'Inter, sans-serif' }}>
                The ultimate platform for rating and being rated. Join millions discovering their appeal in a vibrant, electric community.
              </p>

              {/* Contact Info */}
              <div className="space-y-4">
                {contactInfo.map((item, index) => (
                  <div key={index} className="flex items-center gap-3 text-slate-400 hover:text-pink-500 transition-colors duration-300">
                    <item.icon className="w-5 h-5 flex-shrink-0" />
                    <span className="text-sm" style={{ fontFamily: 'Inter, sans-serif' }}>{item.text}</span>
                  </div>
                ))}
              </div>

              {/* Social Links */}
              <div className="flex items-center gap-4 mt-8">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    aria-label={social.label}
                    className={`p-3 bg-slate-900 rounded-xl ${social.color} transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-pink-600/20`}
                  >
                    <social.icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </div>

            {/* Navigation Links */}
            <div className="lg:col-span-8">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
                {navigation.map((section, index) => (
                  <div key={index}>
                    <h3 className="text-white font-bold text-lg mb-6 tracking-tight" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                      {section.title}
                    </h3>
                    <ul className="space-y-4">
                      {section.links.map((link, linkIndex) => (
                        <li key={linkIndex}>
                          <a
                            href={link.href}
                            className="text-slate-400 hover:text-pink-500 transition-colors duration-300 text-sm inline-block hover:translate-x-1 transform"
                            style={{ fontFamily: 'Inter, sans-serif' }}
                          >
                            {link.name}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Newsletter Section */}
        <div className="border-t border-slate-800 py-12">
          <div className="max-w-2xl mx-auto text-center">
            <h3 className="text-2xl md:text-3xl font-bold mb-4 bg-gradient-to-r from-pink-500 via-rose-500 to-cyan-500 bg-clip-text text-transparent" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              Stay in the Loop
            </h3>
            <p className="text-slate-400 mb-8" style={{ fontFamily: 'Inter, sans-serif' }}>
              Get the latest updates, trends, and exclusive features delivered to your inbox.
            </p>
            <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-6 py-4 bg-slate-900 border border-slate-800 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-pink-600 focus:ring-2 focus:ring-pink-600/20 transition-all duration-300"
                style={{ fontFamily: 'Inter, sans-serif' }}
              />
              <button
                type="submit"
                className="bg-gradient-to-r from-pink-600 to-rose-600 hover:from-pink-700 hover:to-rose-700 text-white font-semibold px-8 py-4 rounded-xl transition-all duration-300 shadow-lg shadow-pink-600/30 hover:shadow-xl hover:shadow-pink-600/40 hover:scale-105"
                style={{ fontFamily: 'Space Grotesk, sans-serif' }}
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-800 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-slate-500 text-sm text-center md:text-left" style={{ fontFamily: 'Inter, sans-serif' }}>
              © {new Date().getFullYear()} Hot or Not. All rights reserved. Made with 🔥 in San Francisco.
            </p>
            <div className="flex items-center gap-6">
              <a href="#contact" className="text-slate-500 hover:text-pink-500 text-sm transition-colors duration-300" style={{ fontFamily: 'Inter, sans-serif' }}>
                Privacy
              </a>
              <a href="#contact" className="text-slate-500 hover:text-pink-500 text-sm transition-colors duration-300" style={{ fontFamily: 'Inter, sans-serif' }}>
                Terms
              </a>
              <a href="#contact" className="text-slate-500 hover:text-pink-500 text-sm transition-colors duration-300" style={{ fontFamily: 'Inter, sans-serif' }}>
                Cookies
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
