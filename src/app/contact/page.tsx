"use client";

import { Mail, MapPin, PhoneCall, Send, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FadeIn, SlideUp, SlideInLeft, SlideInRight } from "@/components/animations";

export default function ContactPage() {
  return (
    <div className="min-h-screen pt-24 pb-20 bg-slate-50">
      {/* Header */}
      <section className="bg-[var(--color-medical-blue-dark)] text-white py-16 mb-16">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <FadeIn>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Contact Us</h1>
            <p className="text-blue-100 text-lg max-w-2xl mx-auto">
              Get in touch with us for third-party manufacturing, PCD Pharma Franchise inquiries, or any other questions.
            </p>
          </FadeIn>
        </div>
      </section>

      <div className="container mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-3 gap-12">
          {/* Contact Information */}
          <div className="lg:col-span-1 space-y-8">
            <SlideInLeft>
              <h2 className="text-2xl font-bold text-[var(--color-medical-blue-dark)] mb-6">Get in Touch</h2>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-green-50 rounded-full flex items-center justify-center shrink-0">
                    <MapPin className="w-6 h-6 text-[var(--color-healthcare-green)]" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-800 mb-1">Corporate Office & Plant</h4>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      Plot No. 123, Pharma City<br />
                      Selaqui Industrial Area<br />
                      Dehradun, Uttarakhand 248011<br />
                      India
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center shrink-0">
                    <PhoneCall className="w-6 h-6 text-[var(--color-medical-blue)]" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-800 mb-1">Phone Numbers</h4>
                    <p className="text-gray-600 text-sm mb-1">+91 98765 43210</p>
                    <p className="text-gray-600 text-sm">+91 11 2345 6789</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-purple-50 rounded-full flex items-center justify-center shrink-0">
                    <Mail className="w-6 h-6 text-purple-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-800 mb-1">Email Addresses</h4>
                    <p className="text-gray-600 text-sm mb-1">info@vigorlifecare.com</p>
                    <p className="text-gray-600 text-sm">sales@vigorlifecare.com</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-orange-50 rounded-full flex items-center justify-center shrink-0">
                    <Clock className="w-6 h-6 text-orange-500" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-800 mb-1">Business Hours</h4>
                    <p className="text-gray-600 text-sm mb-1">Mon - Sat: 9:00 AM - 6:30 PM</p>
                    <p className="text-gray-600 text-sm">Sunday: Closed</p>
                  </div>
                </div>
              </div>
            </SlideInLeft>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <SlideInRight>
              <div className="bg-white rounded-3xl p-8 shadow-xl border border-gray-100">
                <h3 className="text-2xl font-bold text-[var(--color-medical-blue-dark)] mb-6">Send us a Message</h3>
                <form className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="text-sm font-medium text-gray-700 mb-1 block">Full Name</label>
                      <input type="text" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[var(--color-healthcare-green)] focus:border-transparent outline-none transition-all" placeholder="John Doe" />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-700 mb-1 block">Email Address</label>
                      <input type="email" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[var(--color-healthcare-green)] focus:border-transparent outline-none transition-all" placeholder="john@example.com" />
                    </div>
                  </div>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="text-sm font-medium text-gray-700 mb-1 block">Phone Number</label>
                      <input type="tel" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[var(--color-healthcare-green)] focus:border-transparent outline-none transition-all" placeholder="+91 xxxxx xxxxx" />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-700 mb-1 block">Subject</label>
                      <select className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[var(--color-healthcare-green)] focus:border-transparent outline-none transition-all bg-white">
                        <option>General Inquiry</option>
                        <option>PCD Pharma Franchise</option>
                        <option>Third Party Manufacturing</option>
                        <option>Product Information</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-1 block">Message</label>
                    <textarea rows={5} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[var(--color-healthcare-green)] focus:border-transparent outline-none transition-all" placeholder="How can we help you?"></textarea>
                  </div>
                  <Button size="lg" className="w-full md:w-auto px-10 h-14 text-lg">
                    <Send className="w-5 h-5 mr-2" /> Send Message
                  </Button>
                </form>
              </div>
            </SlideInRight>
          </div>
        </div>
      </div>
    </div>
  );
}
