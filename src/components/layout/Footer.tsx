import Link from "next/link";
import { Mail, Phone, MapPin, Globe } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[var(--color-medical-blue-dark)] text-gray-300 pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[var(--color-medical-blue)] to-[var(--color-healthcare-green)] flex items-center justify-center text-white font-bold text-xl shadow-lg">
                V
              </div>
              <span className="font-bold text-xl text-white tracking-tight">
                Vigor Life Care
              </span>
            </div>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Committed to quality pharmaceutical manufacturing, innovation, and affordable healthcare solutions across India.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-[var(--color-healthcare-green)] hover:text-white transition-colors">
                <Globe className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-[var(--color-healthcare-green)] hover:text-white transition-colors">
                <Globe className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-[var(--color-healthcare-green)] hover:text-white transition-colors">
                <Globe className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-[var(--color-healthcare-green)] hover:text-white transition-colors">
                <Globe className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-6 relative inline-block">
              Quick Links
              <span className="absolute -bottom-2 left-0 w-1/2 h-1 bg-[var(--color-healthcare-green)] rounded-full"></span>
            </h3>
            <ul className="space-y-4">
              <li><Link href="/" className="hover:text-[var(--color-healthcare-green)] transition-colors">Home</Link></li>
              <li><Link href="/about" className="hover:text-[var(--color-healthcare-green)] transition-colors">About Us</Link></li>
              <li><Link href="/products" className="hover:text-[var(--color-healthcare-green)] transition-colors">Our Products</Link></li>
              <li><Link href="/franchise" className="hover:text-[var(--color-healthcare-green)] transition-colors">PCD Pharma Franchise</Link></li>
              <li><Link href="/contact" className="hover:text-[var(--color-healthcare-green)] transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          {/* Product Categories */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-6 relative inline-block">
              Categories
              <span className="absolute -bottom-2 left-0 w-1/2 h-1 bg-[var(--color-healthcare-green)] rounded-full"></span>
            </h3>
            <ul className="space-y-4">
              <li><Link href="/products?category=tablets" className="hover:text-[var(--color-healthcare-green)] transition-colors">Tablets & Capsules</Link></li>
              <li><Link href="/products?category=syrups" className="hover:text-[var(--color-healthcare-green)] transition-colors">Liquid Syrups</Link></li>
              <li><Link href="/products?category=injectables" className="hover:text-[var(--color-healthcare-green)] transition-colors">Injectables</Link></li>
              <li><Link href="/products?category=ayurvedic" className="hover:text-[var(--color-healthcare-green)] transition-colors">Ayurvedic Range</Link></li>
              <li><Link href="/products?category=pediatric" className="hover:text-[var(--color-healthcare-green)] transition-colors">Pediatric Care</Link></li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-6 relative inline-block">
              Contact Us
              <span className="absolute -bottom-2 left-0 w-1/2 h-1 bg-[var(--color-healthcare-green)] rounded-full"></span>
            </h3>
            <ul className="space-y-6">
              <li className="flex items-start gap-4">
                <MapPin className="w-6 h-6 text-[var(--color-healthcare-green)] shrink-0 mt-1" />
                <span>Plot No. 123, Pharma City, Selaqui, Dehradun, Uttarakhand 248011</span>
              </li>
              <li className="flex items-center gap-4">
                <Phone className="w-6 h-6 text-[var(--color-healthcare-green)] shrink-0" />
                <span>+91 98765 43210 <br /> +91 11 2345 6789</span>
              </li>
              <li className="flex items-center gap-4">
                <Mail className="w-6 h-6 text-[var(--color-healthcare-green)] shrink-0" />
                <span>info@vigorlifecare.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p>&copy; {new Date().getFullYear()} Vigor Life Care LLP. All rights reserved.</p>
          <div className="flex gap-6 text-sm">
            <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
