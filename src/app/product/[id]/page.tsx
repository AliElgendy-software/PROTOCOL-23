"use client";

import { useState } from "react";
import Image from "next/image";
import { useParams } from "next/navigation";
import { getProductById } from "@/lib/data";
import { ArrowLeft, Minus, Plus, Share2 } from "lucide-react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";

export default function ProductPage() {
    const params = useParams();
    const id = params.id as string;
    const product = getProductById(id);
    const [quantity, setQuantity] = useState(1);
    const [selectedSize, setSelectedSize] = useState<string>("");

    // Get cart context
    const { addToCart } = useCart();

    if (!product) {
        return <div className="min-h-screen flex items-center justify-center text-white">Product not found</div>;
    }

    const isSoldOut = product.status === "sold-out";

    const handleAddToCart = () => {
        if (isSoldOut) return;
        const sizeToAdd = selectedSize || (product.size || "US 9");
        addToCart(product, sizeToAdd, quantity);
    };

    const description = `The ${product.name} features premium materials and the signature design elements that make this silhouette a classic. Sourced from exclusive vaults, this pair is verified authentic and ready to ship.`;

    return (
        <main className="min-h-screen bg-white text-black pt-32 pb-20">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-10">

                    {/* LEFT COLUMN: Image Gallery (60% approx -> col-span-7) */}
                    <div className="md:col-span-7 space-y-4">
                        {/* Main Image */}
                        <div className="relative aspect-square w-full bg-[#f4f4f4] overflow-hidden">
                            <Image
                                src={product.image}
                                alt={product.name}
                                fill
                                className="object-cover object-center"
                                priority
                            />
                        </div>
                        {/* Secondary Grid - Mocking 4 detail shots using main image for now */}
                        <div className="grid grid-cols-2 gap-4">
                            {[1, 2, 3, 4].map((i) => (
                                <div key={i} className="relative aspect-square w-full bg-[#f4f4f4] overflow-hidden">
                                    <Image
                                        src={product.image}
                                        alt={`${product.name} detail ${i}`}
                                        fill
                                        className="object-cover object-center"
                                    />
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* RIGHT COLUMN: Product Info (40% approx -> col-span-5) */}
                    <div className="md:col-span-5 relative">
                        <div className="sticky top-24">
                            <div className="mb-2">
                                <span className="text-[10px] font-bold uppercase tracking-widest text-gray-500">NIKE</span>
                            </div>

                            <h1 className="text-3xl font-bold tracking-tight mb-2 uppercase">{product.name}</h1>

                            <div className="flex flex-col mb-8">
                                <span className="text-xl font-normal">£{product.price}.00 GBP</span>
                                <span className="text-xs text-gray-500 mt-1">Tax included.</span>
                            </div>

                            {/* Size Selector */}
                            <div className="mb-8">
                                <div className="flex justify-between items-center mb-3">
                                    <span className="text-xs font-bold uppercase tracking-wide">Size</span>
                                </div>
                                <div className="flex flex-wrap gap-2">
                                    {/* Mock Sizes */}
                                    {['US 8', 'US 9', 'US 9.5', 'US 10', 'US 10.5', 'US 11'].map((size) => (
                                        <button
                                            key={size}
                                            onClick={() => setSelectedSize(size)}
                                            className={`px-6 py-2 rounded-full text-xs font-medium border transition-all
                                                ${selectedSize === size ? 'bg-black text-white border-black' : 'bg-white text-black border-gray-200 hover:border-black'}
                                            `}
                                        >
                                            {size}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Quantity */}
                            <div className="mb-8">
                                <span className="text-xs font-bold uppercase tracking-wide block mb-3">Quantity</span>
                                <div className="inline-flex items-center border border-gray-300 rounded px-2 h-11 w-32">
                                    <button
                                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                        className="p-2 hover:text-gray-600"
                                    >
                                        <Minus size={14} />
                                    </button>
                                    <input
                                        type="text"
                                        value={quantity}
                                        readOnly
                                        className="w-full text-center text-sm font-medium focus:outline-none"
                                    />
                                    <button
                                        onClick={() => setQuantity(quantity + 1)}
                                        className="p-2 hover:text-gray-600"
                                    >
                                        <Plus size={14} />
                                    </button>
                                </div>
                            </div>

                            {/* Actions */}
                            <div className="space-y-3 mb-10">
                                {isSoldOut ? (
                                    <button className="w-full py-4 bg-black text-white font-bold uppercase tracking-widest text-sm hover:opacity-90 transition-opacity rounded-sm">
                                        Sold Out
                                    </button>
                                ) : (
                                    <>
                                        <button
                                            onClick={handleAddToCart}
                                            className="w-full py-4 border border-black bg-white text-black font-bold uppercase tracking-widest text-sm hover:bg-black hover:text-white transition-all rounded-sm"
                                        >
                                            Add to cart
                                        </button>
                                        <button
                                            onClick={handleAddToCart}
                                            className="w-full py-4 bg-[#5a31f4] text-white font-bold uppercase tracking-widest text-sm hover:brightness-110 transition-all rounded-sm flex items-center justify-center gap-2"
                                        >
                                            Buy with <span className="font-black italic">Shop Pay</span>
                                        </button>
                                    </>
                                )}
                            </div>

                            {/* Description */}
                            <div className="prose prose-sm prose-p:text-gray-600 max-w-none mb-8">
                                <p>{description}</p>
                            </div>

                            <div className="flex items-center gap-2 text-sm text-gray-500 cursor-pointer hover:text-black transition-colors">
                                <Share2 size={16} />
                                <span className="underline underline-offset-4">Share</span>
                            </div>

                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}
