"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import { ArrowDown, ShoppingBag } from "lucide-react";
import { getSortedProducts, Product } from "@/lib/data";
import ProductCard from "@/components/ProductCard";
import NotifyModal from "@/components/NotifyModal";
import SizeGuide from "@/components/SizeGuide";

export default function Home() {
  const products = getSortedProducts();
  const [notifyProduct, setNotifyProduct] = useState<Product | null>(null);
  const productsSectionRef = useRef<HTMLElement>(null);

  const scrollToProducts = () => {
    productsSectionRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <main className="min-h-screen bg-white">
      {/* Hero Section - Keeps Dark Vibes for Contrast */}
      <section className="relative h-[70vh] flex items-center justify-center overflow-hidden pt-16 bg-black">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent z-10" />
          {/* Abstract Background Element */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[var(--color-neon-green)] opacity-10 blur-[120px] rounded-full animate-pulse" />
        </div>

        <div className="relative z-20 text-center px-4 max-w-4xl mx-auto">
          <div className="mb-4 flex justify-center">
            <span className="px-3 py-1 border border-white/20 rounded-full text-xs font-mono text-[var(--color-neon-green)] uppercase tracking-widest bg-white/5">
              New Collection S/S 25
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl font-black text-white mb-6 tracking-tight leading-none">
            PROTOCOL 23.<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-400 to-white">
              EXCLUSIVE DROPS.
            </span>
          </h1>

          <p className="text-lg md:text-xl text-gray-400 mb-8 max-w-2xl mx-auto leading-relaxed">
            Premium Sneakers sourced from the best vaults.
          </p>

          <button
            onClick={scrollToProducts}
            className="group relative inline-flex items-center gap-2 px-8 py-4 bg-white text-black font-bold text-lg rounded-full hover:bg-gray-200 transition-all transform hover:scale-105"
          >
            Shop Now
            <ArrowDown size={20} className="group-hover:translate-y-1 transition-transform" />
          </button>
        </div>

        {/* Gradient Transition to White */}
        <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-b from-transparent to-white z-30 pointer-events-none" />
      </section>

      {/* Product Grid */}
      <section id="products" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="text-2xl font-normal uppercase tracking-widest text-black">Latest Drops</h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-y-12 gap-x-5">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onNotify={(p) => {
                  setNotifyProduct(p);
                }}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-100 py-12 bg-white text-black">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-6">
            <ShoppingBag className="text-black" size={24} />
            <span className="text-2xl font-black tracking-tighter">PROTOCOL 23</span>
          </div>

          <div className="flex flex-wrap justify-center gap-8 mb-8 text-sm text-gray-500">
            <a href="#" className="hover:text-black transition-colors">Instagram</a>
            <a href="#" className="hover:text-black transition-colors">Twitter</a>
            <a href="#" className="hover:text-black transition-colors">Discord</a>
          </div>

          <p className="text-gray-400 text-sm mb-2">
            All products are 100% authentic.
          </p>
          <p className="text-[var(--color-industrial-orange)] text-sm font-semibold">
            No Returns. Checking allowed upon delivery.
          </p>

          <div className="mt-8 text-xs text-gray-400">
            &copy; {new Date().getFullYear()} PROTOCOL 23. All rights reserved.
          </div>
        </div>
      </footer>

      {/* Modals */}
      <NotifyModal
        isOpen={!!notifyProduct}
        onClose={() => setNotifyProduct(null)}
        productName={notifyProduct?.name || ""}
      />
    </main>
  );
}
