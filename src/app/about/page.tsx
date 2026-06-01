"use client";

import Image from "next/image";
import { CheckCircle2, Shield, HeartPulse, Leaf, Globe } from "lucide-react";
import { FadeIn, SlideUp, SlideInLeft, SlideInRight } from "@/components/animations";

export default function AboutPage() {
  return (
    <div className="min-h-screen pt-24 pb-20 bg-white">
      {/* Hero */}
      <section className="container mx-auto px-4 md:px-6 mb-24">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <SlideInLeft>
            <h4 className="text-[var(--color-healthcare-green)] font-bold tracking-wider uppercase text-sm mb-3">Our Story</h4>
            <h1 className="text-4xl md:text-6xl font-bold text-[var(--color-medical-blue-dark)] leading-tight mb-6">
              Committed to Health, Driven by Science
            </h1>
            <p className="text-gray-600 text-lg leading-relaxed mb-6">
              Vigor Life Care LLP is a fast-growing pharmaceutical company dedicated to providing high-quality, reliable, and affordable medicines. Founded with a vision to make healthcare accessible to all, we have established ourselves as a trusted name in the Indian pharma sector.
            </p>
            <p className="text-gray-600 text-lg leading-relaxed">
              Our state-of-the-art manufacturing facilities comply with WHO-GMP standards, ensuring every product that leaves our premises meets global quality benchmarks.
            </p>
          </SlideInLeft>
          <SlideInRight>
            <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-square md:aspect-video lg:aspect-square">
              <Image 
                src="/images/manufacturing_facility_1780038641168.png"
                alt="Vigor Life Care Manufacturing"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              <div className="absolute bottom-8 left-8 right-8 text-white">
                <p className="text-2xl font-bold mb-2">15+ Years</p>
                <p className="text-white/80">Of Excellence in Healthcare</p>
              </div>
            </div>
          </SlideInRight>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="bg-slate-50 py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-12">
            <SlideUp>
              <div className="bg-white p-10 rounded-3xl shadow-sm border border-gray-100 h-full">
                <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center mb-6">
                  <Globe className="w-8 h-8 text-[var(--color-medical-blue)]" />
                </div>
                <h3 className="text-2xl font-bold text-[var(--color-medical-blue-dark)] mb-4">Our Vision</h3>
                <p className="text-gray-600 leading-relaxed">
                  To become a globally recognized pharmaceutical organization known for innovation, quality, and an unwavering commitment to improving human health and well-being.
                </p>
              </div>
            </SlideUp>
            <SlideUp delay={0.2}>
              <div className="bg-white p-10 rounded-3xl shadow-sm border border-gray-100 h-full">
                <div className="w-16 h-16 bg-green-50 rounded-2xl flex items-center justify-center mb-6">
                  <HeartPulse className="w-8 h-8 text-[var(--color-healthcare-green)]" />
                </div>
                <h3 className="text-2xl font-bold text-[var(--color-medical-blue-dark)] mb-4">Our Mission</h3>
                <p className="text-gray-600 leading-relaxed">
                  To manufacture and deliver high-quality, affordable pharmaceutical formulations while maintaining the highest ethical standards and fostering a culture of continuous improvement.
                </p>
              </div>
            </SlideUp>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-24">
        <div className="container mx-auto px-4 md:px-6">
          <FadeIn className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-[var(--color-medical-blue-dark)] mb-6">Our Core Values</h2>
            <p className="text-gray-600 text-lg">
              The principles that guide our business, shape our culture, and drive our commitment to excellence.
            </p>
          </FadeIn>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: Shield, title: "Quality First", desc: "Never compromising on the safety and efficacy of our medicines." },
              { icon: CheckCircle2, title: "Integrity", desc: "Conducting business with transparency, honesty, and high ethical standards." },
              { icon: Leaf, title: "Sustainability", desc: "Adopting eco-friendly manufacturing practices for a greener future." }
            ].map((value, i) => (
              <SlideUp key={i} delay={i * 0.1}>
                <div className="text-center p-8">
                  <div className="w-20 h-20 mx-auto bg-slate-50 rounded-full flex items-center justify-center mb-6 border border-gray-100 group hover:border-[var(--color-healthcare-green)] transition-colors">
                    <value.icon className="w-10 h-10 text-[var(--color-medical-blue)]" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-3">{value.title}</h3>
                  <p className="text-gray-500">{value.desc}</p>
                </div>
              </SlideUp>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
