"use client";

import { useCart } from "@/context/CartContext";
import { Search, ShoppingBag } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function Navbar() {
    const { toggleCart, cartCount } = useCart();
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <nav className={`fixed top-0 w-full z-50 transition-all duration-300 border-b ${scrolled ? "bg-white/90 backdrop-blur-md border-gray-100 py-3" : "bg-transparent border-transparent py-5"}`}>
            <div className="container mx-auto px-4 flex items-center justify-between">

                {/* Placeholder for left balance if needed */}
                <div className="w-20"></div>

                {/* Logo - Center */}
                <Link href="/" className="flex items-center gap-2 group">
                    <ShoppingBag className={`transition-colors ${scrolled ? "text-black" : "text-white mix-blend-difference"}`} />
                    <span className={`text-xl font-black tracking-tighter transition-colors ${scrolled ? "text-black" : "text-white mix-blend-difference"}`}>
                        PROTOCOL 23
                    </span>
                </Link>

                {/* Icons - Right */}
                <div className="flex items-center gap-4 w-20 justify-end">
                    {/* Search - Hidden on mobile for simplicity or implemented later */}

                    <button
                        onClick={toggleCart}
                        className={`relative group flex items-center gap-2 text-sm font-bold transition-colors ${scrolled ? "text-black" : "text-white mix-blend-difference"}`}
                    >
                        <span>CART</span>
                        <span className="bg-white text-black text-[10px] w-5 h-5 rounded-full flex items-center justify-center border border-black">
                            {cartCount}
                        </span>
                    </button>
                </div>
            </div>
        </nav>
    );
}
