"use client";

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowLeft, ShoppingCart, Heart, Share2, ShieldCheck, RefreshCw } from 'lucide-react';
import { toast } from 'react-hot-toast';
import { API_BASE_URL } from '@/lib/api';

interface Item {
    id: string;
    name: string;
    description: string;
    price: number;
    image: string;
    category: string;
}

const ItemDetailsPage = () => {
    const params = useParams();
    const router = useRouter();
    const [item, setItem] = useState<Item | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchItem = async () => {
            try {
                const res = await fetch(`${API_BASE_URL}/api/items/${params.id}`);
                if (!res.ok) throw new Error("Item not found");
                const data = await res.json();
                setItem(data);
            } catch (error) {
                console.error("Failed to fetch item:", error);
                toast.error("Item not found");
                router.push('/items');
            } finally {
                setIsLoading(false);
            }
        };
        fetchItem();
    }, [params.id, router]);

    if (isLoading) return (
        <div className="container mx-auto px-4 py-32 flex justify-center">
            <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin" />
        </div>
    );

    if (!item) return null;

    return (
        <div className="container mx-auto px-4 py-16">
            <Link href="/items" className="inline-flex items-center text-foreground/50 hover:text-primary transition-colors mb-12 group">
                <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
                Back to Catalog
            </Link>

            <div className="flex flex-col lg:flex-row gap-16">
                {/* Image Section */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="lg:w-1/2"
                >
                    <div className="aspect-square glass rounded-[3rem] border border-white/5 overflow-hidden p-8">
                        <img
                            src={item.image}
                            alt={item.name}
                            className="w-full h-full object-contain hover:scale-105 transition-transform duration-500"
                        />
                    </div>
                </motion.div>

                {/* Info Section */}
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="lg:w-1/2 flex flex-col"
                >
                    <div className="mb-8">
                        <span className="inline-block px-4 py-1.5 bg-primary/10 border border-primary/20 text-primary rounded-full text-xs font-bold uppercase tracking-widest mb-6">
                            {item.category}
                        </span>
                        <h1 className="text-4xl md:text-6xl font-black mb-4 leading-tight">{item.name}</h1>
                        <p className="text-4xl font-bold gradient-text mb-8">${item.price.toFixed(2)}</p>
                        <p className="text-foreground/60 text-lg leading-relaxed mb-10">
                            {item.description}
                        </p>
                    </div>

                    <div className="flex flex-wrap gap-4 mb-12">
                        <button className="flex-grow sm:flex-grow-0 btn-primary flex items-center justify-center space-x-3 px-12">
                            <ShoppingCart className="w-5 h-5" />
                            <span>Add to Cart</span>
                        </button>
                        <button className="p-4 rounded-full border border-white/10 hover:bg-white/5 transition-colors">
                            <Heart className="w-6 h-6" />
                        </button>
                        <button className="p-4 rounded-full border border-white/10 hover:bg-white/5 transition-colors">
                            <Share2 className="w-6 h-6" />
                        </button>
                    </div>

                    <div className="grid grid-cols-2 gap-6 pt-12 border-t border-white/5">
                        <div className="flex items-start space-x-4">
                            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                                <ShieldCheck className="w-5 h-5" />
                            </div>
                            <div>
                                <p className="font-bold text-sm">Lifetime Warranty</p>
                                <p className="text-xs text-foreground/40 mt-1">Free repairs & replacements</p>
                            </div>
                        </div>
                        <div className="flex items-start space-x-4">
                            <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center text-accent shrink-0">
                                <RefreshCw className="w-5 h-5" />
                            </div>
                            <div>
                                <p className="font-bold text-sm">30-Day Returns</p>
                                <p className="text-xs text-foreground/40 mt-1">Easy stress-free process</p>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default ItemDetailsPage;
