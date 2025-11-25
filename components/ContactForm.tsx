'use client';

import { useState } from 'react';
import { Flame, Zap, Send, CheckCircle, AlertCircle } from 'lucide-react';

export default function ContactForm() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('loading');
    const formData = new FormData(e.currentTarget);
    const formObject: any = {};
    formData.forEach((value, key) => { formObject[key] = value; });
    try {
      const response = await fetch('https://deep-api-server-2moiw.kinsta.app/api/form_submissions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          form_data: formObject,
          form_id: 'contact_form',
          project_id: 'b05ffa35-9d5e-4306-8ac7-a623621af28e',
          founder_id: '',
          submitted_at: new Date().toISOString()
        })
      });
      if (!response.ok) throw new Error('Failed');
      setStatus('success');
    } catch (error) { setStatus('error'); }
  };

  return (
    <section id="contact" className="relative py-24 md:py-32 bg-slate-900 overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-pink-600/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          
          {/* Left Side - Content */}
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 bg-pink-600/10 text-pink-500 px-4 py-2 rounded-full border border-pink-600/20">
              <Zap className="w-4 h-4" />
              <span className="text-sm font-semibold">Get In Touch</span>
            </div>

            <div className="space-y-6">
              <h2 className="font-['Space_Grotesk'] text-4xl md:text-5xl font-bold tracking-tight text-white">
                Ready to Heat Things Up?
              </h2>
              <p className="font-['Inter'] text-lg leading-relaxed text-slate-400">
                Join the most electrifying rating platform. Whether you're looking to collaborate, have questions, or just want to say hi – we'd love to hear from you.
              </p>
            </div>

            {/* Feature Cards */}
            <div className="space-y-4 pt-4">
              <div className="flex items-start gap-4 group">
                <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-pink-600 to-rose-700 rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-pink-600/50 transition-all duration-300">
                  <Flame className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-['Space_Grotesk'] text-xl font-semibold text-white mb-1">
                    Instant Response
                  </h3>
                  <p className="font-['Inter'] text-slate-400">
                    We typically respond within 24 hours
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 group">
                <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-cyan-500/50 transition-all duration-300">
                  <Zap className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-['Space_Grotesk'] text-xl font-semibold text-white mb-1">
                    Electric Support
                  </h3>
                  <p className="font-['Inter'] text-slate-400">
                    Dedicated team ready to help you shine
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Form */}
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-pink-600 to-cyan-500 rounded-2xl blur-xl opacity-20"></div>
            <div className="relative rounded-2xl bg-white shadow-2xl border border-slate-100 p-8 md:p-10">
              
              {status === 'success' ? (
                <div className="text-center py-12 space-y-4">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
                    <CheckCircle className="w-8 h-8 text-green-600" />
                  </div>
                  <h3 className="font-['Space_Grotesk'] text-2xl font-bold text-slate-900">
                    Message Sent! 🔥
                  </h3>
                  <p className="font-['Inter'] text-slate-600">
                    Thanks for reaching out! We'll get back to you soon.
                  </p>
                  <button
                    onClick={() => setStatus('idle')}
                    className="mt-6 text-pink-600 hover:text-pink-700 font-semibold transition-colors duration-300"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="text-center mb-8">
                    <h3 className="font-['Space_Grotesk'] text-2xl font-bold text-slate-900 mb-2">
                      Let's Connect
                    </h3>
                    <p className="font-['Inter'] text-slate-600">
                      Fill out the form and we'll be in touch
                    </p>
                  </div>

                  {status === 'error' && (
                    <div className="flex items-center gap-3 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl">
                      <AlertCircle className="w-5 h-5 flex-shrink-0" />
                      <p className="text-sm font-medium">
                        Something went wrong. Please try again.
                      </p>
                    </div>
                  )}

                  <div>
                    <label htmlFor="name" className="block font-['Inter'] text-sm font-semibold text-slate-900 mb-2">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      disabled={status === 'loading'}
                      className="w-full rounded-xl border-2 border-slate-200 focus:border-pink-500 focus:ring-pink-500 py-4 px-5 font-['Inter'] text-slate-900 placeholder-slate-400 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                      placeholder="John Doe"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block font-['Inter'] text-sm font-semibold text-slate-900 mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      disabled={status === 'loading'}
                      className="w-full rounded-xl border-2 border-slate-200 focus:border-pink-500 focus:ring-pink-500 py-4 px-5 font-['Inter'] text-slate-900 placeholder-slate-400 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                      placeholder="john@example.com"
                    />
                  </div>

                  <div>
                    <label htmlFor="phone" className="block font-['Inter'] text-sm font-semibold text-slate-900 mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      disabled={status === 'loading'}
                      className="w-full rounded-xl border-2 border-slate-200 focus:border-pink-500 focus:ring-pink-500 py-4 px-5 font-['Inter'] text-slate-900 placeholder-slate-400 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                      placeholder="+1 (555) 000-0000"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block font-['Inter'] text-sm font-semibold text-slate-900 mb-2">
                      Your Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      disabled={status === 'loading'}
                      rows={5}
                      className="w-full rounded-xl border-2 border-slate-200 focus:border-pink-500 focus:ring-pink-500 py-4 px-5 font-['Inter'] text-slate-900 placeholder-slate-400 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed resize-none"
                      placeholder="Tell us what's on your mind..."
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={status === 'loading'}
                    className="w-full bg-pink-600 hover:bg-pink-700 text-white font-semibold rounded-xl px-8 py-4 transition-all duration-300 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3 group"
                  >
                    {status === 'loading' ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <span>Send Message</span>
                        <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                      </>
                    )}
                  </button>

                  <p className="text-center text-sm text-slate-500 font-['Inter']">
                    By submitting, you agree to our terms and privacy policy
                  </p>
                </form>
              )}
            </div>
          </div>

        </div>

        {/* Bottom CTA */}
        <div className="mt-20 text-center">
          <div className="inline-flex items-center gap-2 text-slate-400">
            <Flame className="w-5 h-5 text-pink-600" />
            <p className="font-['Inter'] text-lg">
              Join thousands of users already rating on <span className="text-white font-semibold">Hot or Not</span>
            </p>
            <Flame className="w-5 h-5 text-pink-600" />
          </div>
        </div>
      </div>
    </section>
  );
}
