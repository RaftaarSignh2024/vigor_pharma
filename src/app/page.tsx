"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ShieldCheck, Award, Factory, Users, CheckCircle2, TrendingUp, PhoneCall } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { FadeIn, SlideUp, SlideInLeft, SlideInRight } from "@/components/animations";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[90vh] flex items-center justify-center pt-20 overflow-hidden bg-gradient-to-br from-[#0a192f] via-[var(--color-medical-blue)] to-[var(--color-healthcare-green-light)]">
        {/* Background Image Overlay */}
        <div className="absolute inset-0 z-0 opacity-20">
          <Image
            src="/images/hero_background_1780038609989.png"
            alt="Healthcare Background"
            fill
            className="object-cover"
            priority
          />
        </div>
        
        {/* Abstract shapes */}
        <div className="absolute top-1/4 left-10 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>
        <div className="absolute bottom-1/4 right-10 w-72 h-72 bg-green-400 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse" style={{ animationDelay: '2s' }}></div>

        <div className="container relative z-10 mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <SlideInLeft className="space-y-8">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-white text-sm font-medium backdrop-blur-md">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-ping"></span>
                WHO-GMP Certified Manufacturing
              </div>
              
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white tracking-tight leading-[1.1]">
                Delivering <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-300 to-cyan-300">Trusted</span> Healthcare Solutions
              </h1>
              
              <p className="text-lg md:text-xl text-blue-100 max-w-xl leading-relaxed">
                Vigor Life Care LLP is committed to quality pharmaceutical manufacturing, innovation, and affordable healthcare solutions across India.
              </p>
              
              <div className="flex flex-wrap gap-4 pt-4">
                <Button size="lg" className="bg-white text-[var(--color-medical-blue-dark)] hover:bg-blue-50">
                  Explore Products
                </Button>
                <Button size="lg" variant="outline" className="text-white border-white/30 hover:bg-white/10 hover:border-white">
                  Become Franchise Partner
                </Button>
              </div>
            </SlideInLeft>
            
            <SlideInRight className="relative hidden lg:block h-[600px]">
              <div className="absolute inset-0 bg-gradient-to-tr from-white/10 to-transparent rounded-[3rem] backdrop-blur-md border border-white/20 p-8 transform rotate-3 hover:rotate-0 transition-transform duration-700 shadow-2xl">
                <div className="relative w-full h-full rounded-[2rem] overflow-hidden">
                  <Image 
                    src="/images/product_mockups_1780038670869.png"
                    alt="Premium Medicine Packaging"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            </SlideInRight>
          </div>
        </div>
      </section>

      {/* 2. TRUST INDICATORS */}
      <section className="relative -mt-16 z-20 container mx-auto px-4 md:px-6">
        <SlideUp delay={0.2}>
          <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-8 md:p-12">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x-0 md:divide-x divide-gray-100">
              <div className="flex flex-col items-center justify-center text-center space-y-2">
                <ShieldCheck className="w-10 h-10 text-[var(--color-healthcare-green)] mb-2" />
                <h3 className="text-3xl font-bold text-[var(--color-medical-blue-dark)]">100%</h3>
                <p className="text-gray-500 font-medium">Quality Assured</p>
              </div>
              <div className="flex flex-col items-center justify-center text-center space-y-2">
                <Award className="w-10 h-10 text-[var(--color-healthcare-green)] mb-2" />
                <h3 className="text-3xl font-bold text-[var(--color-medical-blue-dark)]">ISO</h3>
                <p className="text-gray-500 font-medium">9001:2015 Certified</p>
              </div>
              <div className="flex flex-col items-center justify-center text-center space-y-2">
                <Factory className="w-10 h-10 text-[var(--color-healthcare-green)] mb-2" />
                <h3 className="text-3xl font-bold text-[var(--color-medical-blue-dark)]">1000+</h3>
                <p className="text-gray-500 font-medium">Products Formulated</p>
              </div>
              <div className="flex flex-col items-center justify-center text-center space-y-2">
                <Users className="w-10 h-10 text-[var(--color-healthcare-green)] mb-2" />
                <h3 className="text-3xl font-bold text-[var(--color-medical-blue-dark)]">PAN India</h3>
                <p className="text-gray-500 font-medium">Distribution Network</p>
              </div>
            </div>
          </div>
        </SlideUp>
      </section>

      {/* 3. ABOUT COMPANY */}
      <section className="py-24 bg-slate-50 relative overflow-hidden">
        <div className="absolute right-0 top-0 w-1/3 h-full bg-[var(--color-soft-cyan)] opacity-50 rounded-l-[100px] -z-10"></div>
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <SlideInLeft>
              <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-square md:aspect-video lg:aspect-square">
                <Image 
                  src="/images/manufacturing_facility_1780038641168.png"
                  alt="Modern Pharmaceutical Manufacturing Facility"
                  fill
                  className="object-cover"
                />
              </div>
            </SlideInLeft>
            <SlideInRight className="space-y-8">
              <div>
                <h4 className="text-[var(--color-healthcare-green)] font-bold tracking-wider uppercase text-sm mb-3">About Vigor Life Care</h4>
                <h2 className="text-3xl md:text-5xl font-bold text-[var(--color-medical-blue-dark)] leading-tight">
                  Pioneering Excellence in Healthcare Manufacturing
                </h2>
              </div>
              <p className="text-gray-600 text-lg leading-relaxed">
                We are a research-driven pharmaceutical company committed to enhancing patient lives. With state-of-the-art manufacturing facilities and uncompromising ethical standards, we deliver high-quality, affordable medicines across multiple therapeutic segments.
              </p>
              <ul className="space-y-4">
                {[
                  "Advanced WHO-GMP compliant facilities",
                  "Stringent QA/QC protocols at every step",
                  "Dedicated R&D center for innovative formulations",
                  "End-to-end third party manufacturing support"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <CheckCircle2 className="w-6 h-6 text-[var(--color-healthcare-green)] shrink-0" />
                    <span className="text-gray-700 font-medium">{item}</span>
                  </li>
                ))}
              </ul>
              <Button size="lg" className="mt-4">
                Read Our Story <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </SlideInRight>
          </div>
        </div>
      </section>

      {/* 4. PRODUCT CATEGORIES */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <FadeIn className="text-center max-w-3xl mx-auto mb-16">
            <h4 className="text-[var(--color-healthcare-green)] font-bold tracking-wider uppercase text-sm mb-3">Our Portfolio</h4>
            <h2 className="text-3xl md:text-5xl font-bold text-[var(--color-medical-blue-dark)] mb-6">
              Premium Healthcare Categories
            </h2>
            <p className="text-gray-600 text-lg">
              Covering all major therapeutic segments with high-quality formulations, packaged to international standards.
            </p>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: "Tablets & Capsules", desc: "Wide range of generic and specialized oral solids", color: "bg-blue-50" },
              { title: "Liquid Syrups", desc: "High-efficacy pediatric and adult oral liquids", color: "bg-green-50" },
              { title: "Injectables", desc: "Sterile dry powder and liquid injectables", color: "bg-purple-50" },
              { title: "Ayurvedic Range", desc: "Traditional formulations with modern science", color: "bg-orange-50" },
            ].map((category, i) => (
              <SlideUp key={i} delay={i * 0.1}>
                <Card className="group overflow-hidden cursor-pointer border-transparent hover:border-[var(--color-healthcare-green)] transition-all duration-300">
                  <div className={`h-48 ${category.color} relative overflow-hidden flex items-center justify-center`}>
                    <div className="w-32 h-32 bg-white/40 rounded-full absolute -top-10 -right-10 group-hover:scale-150 transition-transform duration-500"></div>
                    <Image 
                      src="/images/product_mockups_1780038670869.png" 
                      alt={category.title} 
                      width={150} 
                      height={150} 
                      className="object-contain z-10 group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <CardContent className="p-6">
                    <h3 className="text-xl font-bold text-[var(--color-medical-blue-dark)] mb-2">{category.title}</h3>
                    <p className="text-gray-500 text-sm mb-4">{category.desc}</p>
                    <span className="text-[var(--color-healthcare-green)] font-medium text-sm flex items-center group-hover:translate-x-2 transition-transform">
                      Explore Range <ArrowRight className="ml-1 w-4 h-4" />
                    </span>
                  </CardContent>
                </Card>
              </SlideUp>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Button variant="outline" size="lg">View All Products</Button>
          </div>
        </div>
      </section>

      {/* 5. WHY CHOOSE US & PCD FRANCHISE (Combined for flow) */}
      <section className="py-24 bg-[var(--color-medical-blue-dark)] text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <SlideInLeft>
              <h4 className="text-green-400 font-bold tracking-wider uppercase text-sm mb-3">Partner With Us</h4>
              <h2 className="text-3xl md:text-5xl font-bold mb-6 leading-tight">
                Grow Your Business with a Trusted PCD Pharma Franchise
              </h2>
              <p className="text-blue-100 text-lg mb-8 leading-relaxed">
                Join our PAN India network and start your own pharma business with exclusive monopoly rights. We provide complete marketing support, visual aids, and promotional materials to ensure your success.
              </p>
              
              <div className="grid sm:grid-cols-2 gap-6 mb-8">
                <div className="bg-white/10 rounded-2xl p-5 border border-white/20 backdrop-blur-sm">
                  <TrendingUp className="w-8 h-8 text-green-400 mb-3" />
                  <h4 className="font-bold text-xl mb-1">Monopoly Rights</h4>
                  <p className="text-blue-200 text-sm">Exclusive operational rights in your target territory.</p>
                </div>
                <div className="bg-white/10 rounded-2xl p-5 border border-white/20 backdrop-blur-sm">
                  <Award className="w-8 h-8 text-green-400 mb-3" />
                  <h4 className="font-bold text-xl mb-1">Marketing Support</h4>
                  <p className="text-blue-200 text-sm">MR bags, visual aids, catch covers, and promotional gifts.</p>
                </div>
              </div>
              
              <Button size="lg" className="bg-[var(--color-healthcare-green)] text-white hover:bg-green-600">
                Inquire for Franchise
              </Button>
            </SlideInLeft>
            
            <SlideInRight>
              <div className="bg-white rounded-[2rem] p-8 md:p-10 shadow-2xl text-gray-800">
                <h3 className="text-2xl font-bold text-[var(--color-medical-blue-dark)] mb-6">Request Callback</h3>
                <form className="space-y-4">
                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-1 block">Full Name</label>
                    <input type="text" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[var(--color-healthcare-green)] focus:border-transparent outline-none transition-all" placeholder="Enter your name" />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-1 block">Phone Number</label>
                    <input type="tel" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[var(--color-healthcare-green)] focus:border-transparent outline-none transition-all" placeholder="Enter your mobile number" />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-1 block">State / District</label>
                    <input type="text" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[var(--color-healthcare-green)] focus:border-transparent outline-none transition-all" placeholder="Target location" />
                  </div>
                  <Button className="w-full h-12 text-lg mt-4">
                    Submit Request
                  </Button>
                </form>
              </div>
            </SlideInRight>
          </div>
        </div>
      </section>

      {/* 6. CTA SECTION */}
      <section className="py-20 bg-[var(--color-healthcare-green)]">
        <div className="container mx-auto px-4 text-center">
          <FadeIn>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Looking for Third-Party Manufacturing?</h2>
            <p className="text-green-50 text-xl max-w-2xl mx-auto mb-10">
              We offer large-scale, cost-effective contract manufacturing services with complete custom packaging and branding support.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button size="lg" variant="white" className="w-full sm:w-auto h-14 px-8 text-lg font-bold">
                Start Manufacturing Partnership
              </Button>
              <Button size="lg" variant="outline" className="w-full sm:w-auto h-14 px-8 text-lg font-bold border-white text-white hover:bg-white hover:text-[var(--color-healthcare-green)]">
                <PhoneCall className="w-5 h-5 mr-2" /> Call Us Now
              </Button>
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
