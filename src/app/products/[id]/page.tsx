import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, Download, PackageOpen, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";

// Note: In Next.js 15+, params is a Promise.
export default async function ProductDetailPage(props: { params: Promise<{ id: string }> }) {
  const params = await props.params;
  
  return (
    <div className="min-h-screen pt-24 pb-20 bg-slate-50">
      <div className="container mx-auto px-4 md:px-6">
        <Link href="/products" className="inline-flex items-center text-sm font-medium text-gray-500 hover:text-[var(--color-healthcare-green)] mb-8 transition-colors">
          <ArrowLeft className="w-4 h-4 mr-2" /> Back to Products
        </Link>
        
        <div className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-gray-100">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
            {/* Product Image */}
            <div className="relative bg-slate-50 rounded-2xl aspect-square flex items-center justify-center p-8 border border-gray-100">
              <div className="absolute top-6 left-6 bg-blue-50 text-[var(--color-medical-blue)] text-sm font-bold px-3 py-1.5 rounded-md">
                Tablets
              </div>
              <Image 
                src="/images/product_mockups_1780038670869.png"
                alt="Product Name"
                width={400}
                height={400}
                className="object-contain"
              />
            </div>
            
            {/* Product Details */}
            <div className="flex flex-col justify-center">
              <h1 className="text-3xl md:text-5xl font-bold text-[var(--color-medical-blue-dark)] mb-4">Vigomox-500</h1>
              
              <div className="bg-green-50 text-[var(--color-healthcare-green-dark)] font-medium p-4 rounded-xl mb-8 border border-green-100">
                <span className="block text-xs text-green-600 uppercase tracking-wider mb-1">Composition</span>
                Amoxicillin 500mg + Clavulanic Acid 125mg Tablets
              </div>
              
              <p className="text-gray-600 leading-relaxed mb-8">
                Vigomox-500 is a broad-spectrum antibiotic formulation used to treat various bacterial infections. Manufactured under strict WHO-GMP guidelines, ensuring high efficacy and safety.
              </p>
              
              <div className="grid grid-cols-2 gap-6 mb-8">
                <div>
                  <div className="flex items-center gap-2 text-gray-700 font-medium mb-1">
                    <PackageOpen className="w-5 h-5 text-[var(--color-medical-blue)]" /> Packaging
                  </div>
                  <p className="text-gray-500 text-sm">10x10 Alu-Alu Blister</p>
                </div>
                <div>
                  <div className="flex items-center gap-2 text-gray-700 font-medium mb-1">
                    <FileText className="w-5 h-5 text-[var(--color-medical-blue)]" /> Category
                  </div>
                  <p className="text-gray-500 text-sm">Antibiotics / Anti-infectives</p>
                </div>
              </div>
              
              <ul className="space-y-3 mb-10">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[var(--color-healthcare-green)] shrink-0 mt-0.5" />
                  <span className="text-gray-600 text-sm">High bioavailability formulation</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[var(--color-healthcare-green)] shrink-0 mt-0.5" />
                  <span className="text-gray-600 text-sm">Premium moisture-resistant Alu-Alu packaging</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[var(--color-healthcare-green)] shrink-0 mt-0.5" />
                  <span className="text-gray-600 text-sm">Available for PCD Franchise & Third-Party Manufacturing</span>
                </li>
              </ul>
              
              <div className="flex flex-col sm:flex-row gap-4 mt-auto">
                <Button size="lg" className="flex-1">
                  Inquire Now
                </Button>
                <Button size="lg" variant="outline" className="flex-1">
                  <Download className="w-4 h-4 mr-2" /> Download LBL
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
