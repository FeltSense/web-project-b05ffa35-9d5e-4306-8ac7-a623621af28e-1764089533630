'use client'

import { Flame, Zap, TrendingUp, Users } from 'lucide-react'

export default function Services() {
  const services = [
    {
      icon: Flame,
      title: "Instant Rating",
      description: "Upload your photos and get real-time ratings from our vibrant community. See how you rank in seconds with our lightning-fast voting system.",
      gradient: "from-pink-600 to-rose-600"
    },
    {
      icon: Zap,
      title: "Live Leaderboards",
      description: "Compete for the top spot on our dynamic leaderboards. Track your score, climb the ranks, and become a Hot or Not legend.",
      gradient: "from-cyan-500 to-blue-600"
    },
    {
      icon: TrendingUp,
      title: "Viral Potential",
      description: "Get discovered by thousands. Our algorithm pushes trending profiles to the spotlight, giving you maximum exposure and engagement.",
      gradient: "from-purple-600 to-pink-600"
    },
    {
      icon: Users,
      title: "Community Vibes",
      description: "Join a thriving community of millions rating, commenting, and connecting. Build your reputation and make your mark in the social sphere.",
      gradient: "from-rose-600 to-pink-700"
    }
  ];

  return (
    <section id="services" className="py-24 md:py-32 bg-slate-900 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-pink-600/10 via-transparent to-cyan-500/10"></div>
      
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white mb-6">
            Electric Features That <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-cyan-400">Ignite</span> Engagement
          </h2>
          <p className="text-lg text-slate-300 font-normal leading-relaxed">
            Experience the thrill of social validation with features designed to keep you hooked and coming back for more.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="group rounded-2xl bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 p-8 md:p-10 hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 hover:border-pink-500/50"
              >
                {/* Icon with Gradient */}
                <div className={`inline-flex items-center justify-center w-16 h-16 rounded-xl bg-gradient-to-br ${service.gradient} mb-6 group-hover:scale-110 transition-transform duration-500`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>

                {/* Content */}
                <h3 className="text-xl md:text-2xl font-semibold text-white mb-4 tracking-tight">
                  {service.title}
                </h3>
                <p className="text-slate-400 font-normal leading-relaxed">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <a
            href="#contact"
            className="inline-block bg-pink-600 hover:bg-pink-700 text-white font-semibold rounded-xl px-8 py-4 transition-all duration-300 shadow-lg hover:shadow-xl hover:shadow-pink-500/50"
          >
            Get Started Now
          </a>
        </div>
      </div>
    </section>
  )
}
