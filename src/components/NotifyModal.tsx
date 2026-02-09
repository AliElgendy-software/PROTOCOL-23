"use client";

import { X } from "lucide-react";
import { useState } from "react";

interface NotifyModalProps {
    isOpen: boolean;
    onClose: () => void;
    productName: string;
}

export default function NotifyModal({ isOpen, onClose, productName }: NotifyModalProps) {
    const [phoneNumber, setPhoneNumber] = useState("");

    if (!isOpen) return null;

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log(`Notify request for ${productName}: ${phoneNumber}`);
        onClose();
        setPhoneNumber("");
        // In a real app, you would play a success toast here
        alert("You've been added to the waitlist!");
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
            <div className="relative w-full max-w-md p-6 bg-[#171717] border border-[#333] rounded-2xl shadow-2xl animate-in zoom-in-95 duration-200">
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 p-2 text-gray-400 hover:text-white transition-colors"
                >
                    <X size={20} />
                </button>

                <h3 className="text-2xl font-bold text-white mb-2">Restock Alert</h3>
                <p className="text-gray-400 mb-6">
                    Enter your WhatsApp number to get notified when <span className="text-white font-semibold">{productName}</span> is back in the stash.
                </p>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <input
                            type="tel"
                            placeholder="+1 234 567 8900"
                            required
                            value={phoneNumber}
                            onChange={(e) => setPhoneNumber(e.target.value)}
                            className="w-full px-4 py-3 bg-[#0a0a0a] border border-[#333] rounded-lg text-white placeholder-gray-600 focus:outline-none focus:border-[var(--color-neon-green)] focus:ring-1 focus:ring-[var(--color-neon-green)] transition-all"
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full py-3 px-4 bg-[var(--color-neon-green)] hover:brightness-110 text-black font-bold uppercase tracking-wide rounded-lg transition-all transform active:scale-95"
                    >
                        Notify Me
                    </button>
                </form>
            </div>
        </div>
    );
}
