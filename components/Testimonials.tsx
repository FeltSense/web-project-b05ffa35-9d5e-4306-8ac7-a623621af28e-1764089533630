'use client'

import Image from 'next/image'

export default function Testimonials() {
  const testimonials = [
    {
      name: "Sarah Chen",
      role: "Content Creator",
      avatar: "https://i.pravatar.cc/150?img=5",
      content: "Hot or Not completely changed how I connect with my audience. The instant feedback is addictive and the community vibe is electric!",
      rating: "9.8"
    },
    {
      name: "Marcus Rodriguez",
      role: "Digital Influencer",
      avatar: "https://i.pravatar.cc/150?img=12",
      content: "I've tried every social app out there, but nothing matches the raw energy and honest ratings you get here. It's refreshingly real.",
      rating: "9.5"
    },
    {
      name: "Emma Thompson",
      role: "Social Media Manager",
      avatar: "https://i.pravatar.cc/150?img=9",
      content: "The thrill of seeing real-time ratings come in is unmatched. This platform brings back the excitement that social media lost.",
      rating: "9.9"
    }
  ];

  return (
    <section id="testimonials" className="py-24 md:py-32 bg-slate-900">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white mb-4">
            Loved by Thousands
          </h2>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            See what our community is saying about the Hot or Not experience
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-8 md:gap-12">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="rounded-2xl bg-white shadow-lg border border-slate-100 p-8 md:p-10 hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 relative"
            >
              {/* Rating Badge */}
              <div className="absolute -top-4 -right-4 bg-gradient-to-br from-pink-600 to-cyan-500 text-white font-bold text-2xl rounded-xl px-4 py-2 shadow-lg">
                {testimonial.rating}
              </div>

              {/* Avatar */}
              <div className="flex items-center gap-4 mb-6">
                <div className="relative w-16 h-16 rounded-full overflow-hidden ring-4 ring-pink-100">
                  <Image
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <h3 className="text-xl md:text-2xl font-semibold text-slate-900">
                    {testimonial.name}
                  </h3>
                  <p className="text-sm text-slate-500">{testimonial.role}</p>
                </div>
              </div>

              {/* Content */}
              <p className="font-normal leading-relaxed text-slate-600 text-lg">
                "{testimonial.content}"
              </p>

              {/* Decorative Element */}
              <div className="mt-6 h-1 w-16 bg-gradient-to-r from-pink-600 to-cyan-500 rounded-full"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
