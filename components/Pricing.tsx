'use client';

import { Check, Zap, Star, Crown } from 'lucide-react';

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 md:py-32 bg-slate-900 relative overflow-hidden">
      {/* Background Glow Effects */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-pink-600/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl"></div>
      
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        {/* Header */}
        <div className="text-center mb-16 md:mb-20">
          <div className="inline-flex items-center gap-2 bg-pink-600/10 border border-pink-600/30 rounded-full px-6 py-2 mb-6">
            <Zap className="w-4 h-4 text-pink-500" />
            <span className="text-pink-400 font-semibold text-sm">Limited Time Pre-Order</span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white mb-6">
            Get Early Access
          </h2>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Be among the first to experience the electric thrill of Hot or Not. Lock in exclusive early-bird pricing before launch.
          </p>
        </div>

        {/* Single Centered Pricing Card */}
        <div className="max-w-lg mx-auto">
          <div className="relative group">
            {/* Glow Effect on Hover */}
            <div className="absolute -inset-1 bg-gradient-to-r from-pink-600 via-rose-500 to-cyan-500 rounded-2xl opacity-50 group-hover:opacity-100 blur-lg transition-all duration-500"></div>
            
            {/* Main Card */}
            <div className="relative bg-white rounded-2xl shadow-2xl border border-slate-100 overflow-hidden">
              {/* Premium Badge */}
              <div className="absolute top-6 right-6">
                <div className="bg-gradient-to-r from-pink-600 to-rose-600 text-white px-4 py-2 rounded-full flex items-center gap-2 shadow-lg">
                  <Crown className="w-4 h-4" />
                  <span className="text-sm font-bold">Early Bird</span>
                </div>
              </div>

              <div className="p-8 md:p-10">
                {/* Plan Name */}
                <div className="mb-6">
                  <h3 className="text-2xl md:text-3xl font-bold tracking-tight text-slate-900 mb-2">
                    Founder Access
                  </h3>
                  <p className="text-slate-600 leading-relaxed">
                    Join the community before everyone else
                  </p>
                </div>

                {/* Price */}
                <div className="mb-8">
                  <div className="flex items-baseline gap-2 mb-2">
                    <span className="text-6xl md:text-7xl font-bold tracking-tight text-slate-900">$29</span>
                    <span className="text-slate-500 text-lg line-through">$49</span>
                  </div>
                  <div className="inline-flex items-center gap-2 bg-pink-50 border border-pink-200 rounded-lg px-4 py-2">
                    <Star className="w-4 h-4 text-pink-600 fill-pink-600" />
                    <span className="text-pink-700 font-semibold text-sm">Save 41% - Pre-Order Only</span>
                  </div>
                </div>

                {/* Features */}
                <div className="space-y-4 mb-8">
                  {[
                    'Unlimited rating submissions',
                    'Priority profile placement',
                    'Advanced analytics dashboard',
                    'Exclusive founder badge',
                    'Early access to new features',
                    'Ad-free experience forever',
                    'VIP community access',
                    'Lifetime updates included'
                  ].map((feature, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <div className="flex-shrink-0 w-6 h-6 rounded-full bg-gradient-to-br from-pink-600 to-rose-600 flex items-center justify-center mt-0.5">
                        <Check className="w-4 h-4 text-white stroke-[3]" />
                      </div>
                      <span className="text-slate-700 leading-relaxed">{feature}</span>
                    </div>
                  ))}
                </div>

                {/* CTA Button - Stripe */}
                <button
                  onClick={() => window.location.href = 'https://buy.stripe.com/test_cNicN778gcvQ2NZ3gV6Ri00'}
                  className="w-full py-4 bg-pink-600 hover:bg-pink-700 text-white font-bold rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-[1.02] flex items-center justify-center gap-2 group"
                >
                  <span>Pre-Order Now - $29</span>
                  <Zap className="w-5 h-5 group-hover:rotate-12 transition-transform duration-300" />
                </button>

                {/* Trust Signals */}
                <div className="mt-6 pt-6 border-t border-slate-200">
                  <div className="flex items-center justify-center gap-6 text-sm text-slate-500">
                    <div className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-green-600" />
                      <span>Secure Payment</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-green-600" />
                      <span>Instant Access</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Accent Bar */}
              <div className="h-2 bg-gradient-to-r from-pink-600 via-rose-600 to-cyan-500"></div>
            </div>
          </div>

          {/* Additional Info */}
          <div className="mt-8 text-center">
            <p className="text-slate-400 text-sm">
              🔥 <span className="font-semibold text-pink-400">47 founders</span> joined in the last 24 hours
            </p>
          </div>
        </div>

        {/* FAQ Teaser */}
        <div className="mt-20 text-center">
          <p className="text-slate-400 mb-4">Questions about pre-ordering?</p>
          <a 
            href="#contact" 
            className="inline-flex items-center gap-2 text-pink-400 hover:text-pink-300 font-semibold transition-colors duration-300"
          >
            Contact our team
            <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
