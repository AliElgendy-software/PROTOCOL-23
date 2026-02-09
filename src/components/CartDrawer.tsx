"use client";

import { useCart } from "@/context/CartContext";
import { X, Minus, Plus, Trash2 } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef } from "react";

export default function CartDrawer() {
    const { items, isOpen, toggleCart, removeFromCart, updateQuantity, cartTotal } = useCart();
    const drawerRef = useRef<HTMLDivElement>(null);

    // Close on escape key
    useEffect(() => {
        const handleEsc = (e: KeyboardEvent) => {
            if (isOpen && e.key === 'Escape') toggleCart();
        };
        window.addEventListener('keydown', handleEsc);
        return () => window.removeEventListener('keydown', handleEsc);
    }, [isOpen, toggleCart]);

    // Close on click outside
    useEffect(() => {
        const handleClickOutside = (e: MouseEvent) => {
            if (isOpen && drawerRef.current && !drawerRef.current.contains(e.target as Node)) {
                toggleCart();
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, [isOpen, toggleCart]);

    const handleCheckout = () => {
        if (items.length === 0) return;

        let message = "Hello PROTOCOL 23, I would like to place an order:\n\n";
        items.forEach(item => {
            message += `- ${item.product.name} (Size: ${item.size}) x${item.quantity}\n`;
        });
        message += `\nTotal: £${cartTotal}.00 GBP`;
        message += "\n\nIs this order available?";

        const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(message)}`;
        window.open(whatsappUrl, "_blank");
    };

    return (
        <>
            {/* Backdrop */}
            <div
                className={`fixed inset-0 bg-black/50 z-[60] transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
                aria-hidden="true"
            />

            {/* Drawer */}
            <div
                ref={drawerRef}
                className={`fixed top-0 right-0 h-full w-full max-w-md bg-white z-[70] shadow-2xl transform transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}
            >
                <div className="flex flex-col h-full">

                    {/* Header */}
                    <div className="flex items-center justify-between p-6 border-b border-gray-100">
                        <h2 className="text-lg font-bold uppercase tracking-wide">Shopping Cart ({items.length})</h2>
                        <button onClick={toggleCart} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                            <X size={20} />
                        </button>
                    </div>

                    {/* Items List */}
                    <div className="flex-1 overflow-y-auto p-6 space-y-6">
                        {items.length === 0 ? (
                            <div className="flex flex-col items-center justify-center h-full text-gray-500 space-y-4">
                                <p>Your cart is empty.</p>
                                <button onClick={toggleCart} className="text-black underline underline-offset-4 hover:text-gray-700">
                                    Continue Shopping
                                </button>
                            </div>
                        ) : (
                            items.map((item) => (
                                <div key={`${item.product.id}-${item.size}`} className="flex gap-4">
                                    <div className="relative w-20 h-20 bg-[#f4f4f4] flex-shrink-0">
                                        <Image
                                            src={item.product.image}
                                            alt={item.product.name}
                                            fill
                                            className="object-cover"
                                        />
                                    </div>
                                    <div className="flex-1 flex flex-col justify-between">
                                        <div>
                                            <div className="flex justify-between items-start">
                                                <h3 className="text-sm font-bold uppercase tracking-wide pr-4">{item.product.name}</h3>
                                                <button
                                                    onClick={() => removeFromCart(item.product.id, item.size)}
                                                    className="text-gray-400 hover:text-red-500 transition-colors"
                                                >
                                                    <Trash2 size={16} />
                                                </button>
                                            </div>
                                            <p className="text-xs text-gray-500 mt-1">Size: {item.size}</p>
                                        </div>
                                        <div className="flex justify-between items-end">
                                            <div className="inline-flex items-center border border-gray-200 rounded h-8">
                                                <button
                                                    onClick={() => updateQuantity(item.product.id, item.size, item.quantity - 1)}
                                                    className="px-2 h-full hover:bg-gray-50"
                                                >
                                                    <Minus size={12} />
                                                </button>
                                                <span className="w-8 text-center text-xs font-medium">{item.quantity}</span>
                                                <button
                                                    onClick={() => updateQuantity(item.product.id, item.size, item.quantity + 1)}
                                                    className="px-2 h-full hover:bg-gray-50"
                                                >
                                                    <Plus size={12} />
                                                </button>
                                            </div>
                                            <span className="text-sm font-medium">£{item.product.price * item.quantity}</span>
                                        </div>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>

                    {/* Footer */}
                    {items.length > 0 && (
                        <div className="border-t border-gray-100 p-6 bg-gray-50/50">
                            <div className="flex justify-between items-center mb-4">
                                <span className="text-sm font-bold uppercase">Total</span>
                                <span className="text-lg font-bold">£{cartTotal}.00 GBP</span>
                            </div>
                            <p className="text-xs text-gray-500 mb-4 text-center">Shipping & taxes calculated at checkout (via WhatsApp).</p>
                            <button
                                onClick={handleCheckout}
                                className="w-full py-4 bg-black text-white font-bold uppercase tracking-widest text-sm hover:opacity-90 transition-opacity rounded-sm"
                            >
                                Checkout
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </>
    );
}
