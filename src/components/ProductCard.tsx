import Link from "next/link";
import Image from "next/image";
import { Product } from "@/lib/data";

interface ProductCardProps {
    product: Product;
    onNotify: (product: Product) => void;
}

export default function ProductCard({ product, onNotify }: ProductCardProps) {
    const isSoldOut = product.status === "sold-out";

    return (
        <Link href={`/product/${product.id}`} className="group flex flex-col cursor-pointer">
            {/* Image Container */}
            <div className="relative aspect-square w-full overflow-hidden bg-[#f4f4f4] mb-4">
                <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover object-center"
                    sizes="(max-width: 768px) 50vw, 25vw"
                />

                {/* Status Badge - Pill Style */}
                {isSoldOut && (
                    <div className="absolute bottom-3 left-3">
                        <span className="px-3 py-1.5 bg-black text-white text-[11px] font-medium rounded-full tracking-wide">
                            Sold out
                        </span>
                    </div>
                )}
            </div>

            {/* Content */}
            <div className="flex flex-col items-start gap-1">
                <h3 className="text-[13px] font-normal text-black tracking-wide uppercase group-hover:underline decoration-1 underline-offset-4">
                    {product.name}
                </h3>
                <div className="flex items-center gap-2">
                    <span className="text-black font-normal text-[13px] tracking-wide">
                        £{product.price} GBP
                    </span>
                    <span className="text-[10px] text-[var(--color-neon-green)] font-mono uppercase tracking-tight">Free Shipping</span>
                </div>
            </div>
        </Link>
    );
}
