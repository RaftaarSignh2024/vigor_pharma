"use client";

import Image from "next/image";
import { CheckCircle2, TrendingUp, Handshake, Map, Briefcase, PhoneCall } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { FadeIn, SlideUp, SlideInLeft, SlideInRight } from "@/components/animations";

export default function FranchisePage() {
  return (
    <div className="min-h-screen pt-24 pb-20 bg-slate-50">
      {/* Hero */}
      <section className="bg-[var(--color-medical-blue-dark)] text-white py-20 mb-16">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <FadeIn className="max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">PCD Pharma Franchise</h1>
            <p className="text-xl text-blue-100 mb-8">
              Partner with Vigor Life Care for a highly profitable, monopoly-based pharma franchise business across India.
            </p>
            <Button size="lg" className="bg-[var(--color-healthcare-green)] hover:bg-green-600 text-white border-none h-14 px-8 text-lg">
              Apply for Monopoly Rights
            </Button>
          </FadeIn>
        </div>
      </section>

      <div className="container mx-auto px-4 md:px-6">
        {/* Why Choose Us */}
        <div className="mb-24">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[var(--color-medical-blue-dark)]">Why Partner With Us?</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Map, title: "Monopoly Rights", desc: "Exclusive business rights in your district without any competition." },
              { icon: Briefcase, title: "Promotional Support", desc: "Free MR bags, visual aids, catch covers, and marketing tools." },
              { icon: TrendingUp, title: "High ROI", desc: "Premium quality products with highly competitive pricing." },
              { icon: Handshake, title: "Fast Dispatch", desc: "Same-day order processing and reliable logistics network." }
            ].map((feature, i) => (
              <SlideUp key={i} delay={i * 0.1}>
                <Card className="h-full text-center hover:-translate-y-2 transition-transform duration-300">
                  <CardContent className="p-8">
                    <div className="w-16 h-16 rounded-2xl bg-green-50 flex items-center justify-center mx-auto mb-6 text-[var(--color-healthcare-green)]">
                      <feature.icon className="w-8 h-8" />
                    </div>
                    <h3 className="font-bold text-xl mb-3 text-[var(--color-medical-blue-dark)]">{feature.title}</h3>
                    <p className="text-gray-600 text-sm">{feature.desc}</p>
                  </CardContent>
                </Card>
              </SlideUp>
            ))}
          </div>
        </div>

        {/* Requirements & Form */}
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <SlideInLeft>
            <h2 className="text-3xl font-bold text-[var(--color-medical-blue-dark)] mb-6">Start Your Journey Today</h2>
            <p className="text-gray-600 mb-8 leading-relaxed">
              We are expanding our presence pan-India and looking for dedicated pharma distributors, medical representatives, and entrepreneurs.
            </p>
            
            <h3 className="text-xl font-bold text-gray-800 mb-4">Requirements:</h3>
            <ul className="space-y-4 mb-8">
              <li className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-[var(--color-healthcare-green)]" />
                <span className="text-gray-700">Valid Wholesale Drug License</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-[var(--color-healthcare-green)]" />
                <span className="text-gray-700">GST Registration Number</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-[var(--color-healthcare-green)]" />
                <span className="text-gray-700">Experience in pharma sales/distribution</span>
              </li>
            </ul>

            <div className="bg-blue-50 p-6 rounded-2xl border border-blue-100 flex items-center gap-4">
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shrink-0">
                <PhoneCall className="w-6 h-6 text-[var(--color-medical-blue)]" />
              </div>
              <div>
                <p className="text-sm text-gray-500 font-medium">Direct Contact</p>
                <p className="text-xl font-bold text-[var(--color-medical-blue-dark)]">+91 98765 43210</p>
              </div>
            </div>
          </SlideInLeft>

          <SlideInRight>
            <div className="bg-white rounded-3xl p-8 shadow-xl border border-gray-100">
              <h3 className="text-2xl font-bold text-[var(--color-medical-blue-dark)] mb-6">Franchise Inquiry Form</h3>
              <form className="space-y-5">
                <div className="grid grid-cols-2 gap-5">
                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-1 block">First Name</label>
                    <input type="text" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[var(--color-healthcare-green)] focus:border-transparent outline-none transition-all" />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-1 block">Last Name</label>
                    <input type="text" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[var(--color-healthcare-green)] focus:border-transparent outline-none transition-all" />
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1 block">Mobile Number</label>
                  <input type="tel" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[var(--color-healthcare-green)] focus:border-transparent outline-none transition-all" />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1 block">Target Location (State/District)</label>
                  <input type="text" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[var(--color-healthcare-green)] focus:border-transparent outline-none transition-all" />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1 block">Message</label>
                  <textarea rows={4} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[var(--color-healthcare-green)] focus:border-transparent outline-none transition-all"></textarea>
                </div>
                <Button className="w-full h-12 text-lg">Submit Application</Button>
              </form>
            </div>
          </SlideInRight>
        </div>
      </div>
    </div>
  );
}
