'use client'

import Image from 'next/image'
import Link from 'next/link'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-pink-600 via-rose-700 to-slate-900">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-pink-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl animate-pulse delay-700"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-rose-600/10 rounded-full blur-3xl"></div>
      </div>

      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:64px_64px]"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-32 md:py-40">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div className="text-center lg:text-left">
            {/* Badge */}
            <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-6 py-3 mb-8 hover:bg-white/15 transition-all duration-300">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-cyan-500"></span>
              </span>
              <span className="text-white font-semibold text-sm tracking-wide">Live Now • Join 1M+ Users</span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white mb-6 font-['Space_Grotesk']">
              Rate the World.
              <br />
              <span className="bg-gradient-to-r from-pink-300 via-rose-200 to-cyan-300 bg-clip-text text-transparent">
                Get Rated Back.
              </span>
            </h1>

            {/* Subheadline */}
            <p className="text-xl md:text-2xl text-slate-200 leading-relaxed mb-10 max-w-2xl mx-auto lg:mx-0 font-['Inter']">
              The ultimate social experience where your opinion matters. Vote on photos, compete for ratings, and climb the leaderboard in real-time.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Link
                href="#contact"
                className="group relative bg-white hover:bg-slate-50 text-slate-900 font-semibold rounded-xl px-10 py-5 transition-all duration-300 shadow-2xl hover:shadow-pink-500/50 hover:scale-105 overflow-hidden"
              >
                <span className="relative z-10 flex items-center justify-center space-x-2">
                  <span>Start Rating Now</span>
                  <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-pink-500/20 to-cyan-500/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
              </Link>

              <Link
                href="#services"
                className="border-2 border-white/30 hover:border-white text-white hover:bg-white/10 backdrop-blur-sm rounded-xl px-10 py-5 font-semibold transition-all duration-300 hover:scale-105 text-center"
              >
                See How It Works
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 mt-16 pt-12 border-t border-white/20">
              <div className="text-center lg:text-left">
                <div className="text-3xl md:text-4xl font-bold text-white mb-1 font-['Space_Grotesk']">1M+</div>
                <div className="text-slate-300 text-sm">Active Users</div>
              </div>
              <div className="text-center lg:text-left">
                <div className="text-3xl md:text-4xl font-bold text-white mb-1 font-['Space_Grotesk']">50M+</div>
                <div className="text-slate-300 text-sm">Ratings Given</div>
              </div>
              <div className="text-center lg:text-left">
                <div className="text-3xl md:text-4xl font-bold text-white mb-1 font-['Space_Grotesk']">4.9★</div>
                <div className="text-slate-300 text-sm">App Rating</div>
              </div>
            </div>
          </div>

          {/* Right Visual - Rating Cards */}
          <div className="relative hidden lg:block">
            <div className="relative">
              {/* Main Card */}
              <div className="relative z-20 rounded-3xl overflow-hidden shadow-2xl border-4 border-white/20 hover:scale-105 transition-all duration-500">
                <Image
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=1920&q=80"
                  alt="Profile to rate"
                  width={600}
                  height={700}
                  className="w-full h-[500px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent"></div>
                
                {/* Rating Overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-8">
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h3 className="text-2xl font-bold text-white mb-1 font-['Space_Grotesk']">Sarah, 24</h3>
                      <div className="flex items-center space-x-2">
                        <div className="flex text-yellow-400">
                          {[...Array(5)].map((_, i) => (
                            <svg key={i} className="w-5 h-5 fill-current" viewBox="0 0 20 20">
                              <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                            </svg>
                          ))}
                        </div>
                        <span className="text-white font-semibold">9.2</span>
                      </div>
                    </div>
                    <div className="bg-pink-600 text-white px-4 py-2 rounded-full font-bold text-sm">
                      #47 Today
                    </div>
                  </div>
                  
                  {/* Action Buttons */}
                  <div className="grid grid-cols-2 gap-4">
                    <button className="bg-gradient-to-r from-pink-600 to-pink-700 hover:from-pink-700 hover:to-pink-800 text-white font-bold py-4 rounded-xl transition-all duration-300 shadow-lg hover:scale-105 flex items-center justify-center space-x-2">
                      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M2 10.5a1.5 1.5 0 113 0v6a1.5 1.5 0 01-3 0v-6zM6 10.333v5.43a2 2 0 001.106 1.79l.05.025A4 4 0 008.943 18h5.416a2 2 0 001.962-1.608l1.2-6A2 2 0 0015.56 8H12V4a2 2 0 00-2-2 1 1 0 00-1 1v.667a4 4 0 01-.8 2.4L6.8 7.933a4 4 0 00-.8 2.4z" />
                      </svg>
                      <span>HOT</span>
                    </button>
                    <button className="bg-slate-800 hover:bg-slate-700 text-white font-bold py-4 rounded-xl transition-all duration-300 shadow-lg hover:scale-105 flex items-center justify-center space-x-2">
                      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M18 9.5a1.5 1.5 0 11-3 0v-6a1.5 1.5 0 013 0v6zM14 9.667v-5.43a2 2 0 00-1.105-1.79l-.05-.025A4 4 0 0011.055 2H5.64a2 2 0 00-1.962 1.608l-1.2 6A2 2 0 004.44 12H8v4a2 2 0 002 2 1 1 0 001-1v-.667a4 4 0 01.8-2.4l1.4-1.866a4 4 0 00.8-2.4z" />
                      </svg>
                      <span>NOT</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Background Cards */}
              <div className="absolute -top-8 -right-8 w-64 h-80 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-3xl opacity-20 rotate-6 blur-sm"></div>
              <div className="absolute -bottom-8 -left-8 w-64 h-80 bg-gradient-to-br from-pink-500 to-rose-600 rounded-3xl opacity-20 -rotate-6 blur-sm"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 animate-bounce">
        <div className="flex flex-col items-center space-y-2">
          <span className="text-white/60 text-sm font-medium">Scroll to explore</span>
          <svg className="w-6 h-6 text-white/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </div>
    </section>
  )
}
