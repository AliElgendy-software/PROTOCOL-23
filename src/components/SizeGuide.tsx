"use client";

import { X, Ruler } from "lucide-react";
import { useState } from "react";

export default function SizeGuide() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <>
            <button
                onClick={() => setIsOpen(true)}
                className="flex items-center gap-2 px-4 py-2 text-sm text-gray-400 hover:text-white border border-gray-800 hover:border-gray-600 rounded-full transition-all"
            >
                <Ruler size={16} />
                Size Guide
            </button>

            {isOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
                    <div className="relative w-full max-w-lg bg-[#171717] border border-[#333] rounded-2xl shadow-2xl p-6 animate-in zoom-in-95 duration-200">
                        <button
                            onClick={() => setIsOpen(false)}
                            className="absolute top-4 right-4 p-2 text-gray-400 hover:text-white transition-colors"
                        >
                            <X size={20} />
                        </button>

                        <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                            <Ruler className="text-[var(--color-industrial-orange)]" />
                            Size Guide
                        </h3>

                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr className="border-b border-[#333]">
                                        <th className="py-3 px-4 text-gray-400 font-semibold text-sm uppercase">EU Size</th>
                                        <th className="py-3 px-4 text-gray-400 font-semibold text-sm uppercase">US Size</th>
                                        <th className="py-3 px-4 text-gray-400 font-semibold text-sm uppercase">CM Length</th>
                                    </tr>
                                </thead>
                                <tbody className="text-gray-300">
                                    <tr className="border-b border-[#333/50] hover:bg-[#333/20]">
                                        <td className="py-3 px-4">40</td>
                                        <td className="py-3 px-4">US 7</td>
                                        <td className="py-3 px-4">25 cm</td>
                                    </tr>
                                    <tr className="border-b border-[#333/50] hover:bg-[#333/20]">
                                        <td className="py-3 px-4">41</td>
                                        <td className="py-3 px-4">US 8</td>
                                        <td className="py-3 px-4">26 cm</td>
                                    </tr>
                                    <tr className="border-b border-[#333/50] hover:bg-[#333/20]">
                                        <td className="py-3 px-4">42</td>
                                        <td className="py-3 px-4">US 8.5</td>
                                        <td className="py-3 px-4">26.5 cm</td>
                                    </tr>
                                    <tr className="border-b border-[#333/50] hover:bg-[#333/20]">
                                        <td className="py-3 px-4">43</td>
                                        <td className="py-3 px-4">US 9.5</td>
                                        <td className="py-3 px-4">27.5 cm</td>
                                    </tr>
                                    <tr className="border-b border-[#333/50] hover:bg-[#333/20]">
                                        <td className="py-3 px-4">44</td>
                                        <td className="py-3 px-4">US 10</td>
                                        <td className="py-3 px-4">28 cm</td>
                                    </tr>
                                    <tr className="hover:bg-[#333/20]">
                                        <td className="py-3 px-4">45</td>
                                        <td className="py-3 px-4">US 11</td>
                                        <td className="py-3 px-4">29 cm</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>

                        <p className="text-gray-500 text-xs mt-4">
                            * Measurements are approximate. We recommend going 0.5 size up for wider feet.
                        </p>
                    </div>
                </div>
            )}
        </>
    );
}
