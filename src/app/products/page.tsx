"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Search, Filter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { FadeIn, SlideUp } from "@/components/animations";

const categories = ["All", "Tablets", "Capsules", "Syrups", "Injectables", "Ayurvedic"];

const products = Array.from({ length: 12 }).map((_, i) => ({
  id: i + 1,
  name: `Vigo${["mox", "cef", "vit", "cal", "pan", "rab"][i % 6]}-${["500", "200", "Plus", "DSR", "O", "LB"][i % 6]}`,
  category: categories[(i % 5) + 1],
  composition: "Amoxicillin 500mg + Clavulanic Acid 125mg",
  packaging: "10x10 Alu-Alu",
}));

export default function ProductsPage() {
  return (
    <div className="min-h-screen pt-24 pb-20 bg-slate-50">
      <div className="bg-[var(--color-medical-blue-dark)] text-white py-16 mb-12">
        <div className="container mx-auto px-4 md:px-6">
          <FadeIn>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Product Portfolio</h1>
            <p className="text-blue-100 text-lg max-w-2xl">
              Explore our wide range of high-quality pharmaceutical formulations manufactured in WHO-GMP certified facilities.
            </p>
          </FadeIn>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row gap-8 mb-10 items-center justify-between">
          <div className="flex gap-2 overflow-x-auto w-full md:w-auto pb-2 scrollbar-hide">
            {categories.map((cat, i) => (
              <button 
                key={i} 
                className={`whitespace-nowrap px-6 py-2 rounded-full text-sm font-medium transition-colors ${i === 0 ? "bg-[var(--color-healthcare-green)] text-white" : "bg-white text-gray-600 hover:bg-gray-100 border border-gray-200"}`}
              >
                {cat}
              </button>
            ))}
          </div>
          
          <div className="flex gap-2 w-full md:w-auto">
            <div className="relative flex-1 md:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input type="text" placeholder="Search products..." className="w-full pl-10 pr-4 py-2 rounded-full border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[var(--color-healthcare-green)] text-sm" />
            </div>
            <Button variant="outline" size="icon" className="rounded-full shrink-0 border-gray-200">
              <Filter className="w-4 h-4 text-gray-600" />
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map((product, i) => (
            <SlideUp key={product.id} delay={(i % 4) * 0.1}>
              <Link href={`/products/${product.id}`}>
                <Card className="group h-full cursor-pointer border-transparent hover:border-[var(--color-healthcare-green)]">
                  <div className="bg-white p-6 rounded-t-2xl flex items-center justify-center relative overflow-hidden">
                    <div className="absolute top-4 right-4 bg-blue-50 text-[var(--color-medical-blue)] text-xs font-bold px-2 py-1 rounded">
                      {product.category}
                    </div>
                    <Image 
                      src="/images/product_mockups_1780038670869.png"
                      alt={product.name}
                      width={180}
                      height={180}
                      className="object-contain group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <CardContent className="p-5 border-t border-gray-50 bg-slate-50/50 rounded-b-2xl">
                    <h3 className="font-bold text-lg text-[var(--color-medical-blue-dark)] mb-1 group-hover:text-[var(--color-healthcare-green)] transition-colors">{product.name}</h3>
                    <p className="text-xs text-gray-500 mb-3 line-clamp-2">{product.composition}</p>
                    <div className="flex items-center justify-between mt-auto">
                      <span className="text-xs font-medium text-gray-600 bg-white px-2 py-1 rounded border border-gray-100">{product.packaging}</span>
                      <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-[var(--color-healthcare-green)] group-hover:translate-x-1 transition-all" />
                    </div>
                  </CardContent>
                </Card>
              </Link>
            </SlideUp>
          ))}
        </div>
        
        <div className="flex justify-center mt-12">
          <Button variant="outline" size="lg">Load More Products</Button>
        </div>
      </div>
    </div>
  );
}
