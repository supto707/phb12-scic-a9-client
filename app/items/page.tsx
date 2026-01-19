"use client";

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ShoppingCart, Search, Filter } from 'lucide-react';
import { API_BASE_URL } from '@/lib/api';

interface Item {
    id: string;
    name: string;
    description: string;
    price: number;
    image: string;
    category: string;
}

const ItemsPage = () => {
    const [items, setItems] = useState<Item[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [search, setSearch] = useState('');

    useEffect(() => {
        const fetchItems = async () => {
            try {
                const res = await fetch(`${API_BASE_URL}/api/items`);
                const data = await res.json();
                setItems(data);
            } catch (error) {
                console.error("Failed to fetch items:", error);
            } finally {
                setIsLoading(false);
            }
        };
        fetchItems();
    }, []);

    const filteredItems = items.filter(item =>
        item.name.toLowerCase().includes(search.toLowerCase()) ||
        item.category.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="container mx-auto px-4 py-16">
            <div className="flex flex-col md:flex-row justify-between items-center mb-16 gap-6">
                <div>
                    <h1 className="text-4xl font-bold mb-2">Premium Catalog</h1>
                    <p className="text-foreground/60">Explore our curated collection of high-end essentials.</p>
                </div>

                <div className="flex w-full md:w-auto gap-4">
                    <div className="relative flex-grow">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/20" />
                        <input
                            type="text"
                            placeholder="Search items..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="w-full md:w-80 pl-12 pr-4 py-3 bg-white/5 border border-white/10 rounded-2xl focus:outline-none focus:border-primary transition-colors"
                        />
                    </div>
                    <button className="p-3 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 transition-colors">
                        <Filter className="w-5 h-5" />
                    </button>
                </div>
            </div>

            {isLoading ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {[...Array(8)].map((_, i) => (
                        <div key={i} className="animate-pulse">
                            <div className="aspect-square bg-white/5 rounded-3xl mb-4" />
                            <div className="h-4 bg-white/5 rounded w-3/4 mb-2" />
                            <div className="h-4 bg-white/5 rounded w-1/2" />
                        </div>
                    ))}
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {filteredItems.map((item, i) => (
                        <motion.div
                            key={item.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                            className="group glass rounded-3xl border border-white/5 overflow-hidden card-hover"
                        >
                            <Link href={`/items/${item.id}`} className="block relative aspect-square overflow-hidden bg-white/5">
                                <img
                                    src={item.image}
                                    alt={item.name}
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                />
                                <div className="absolute top-4 left-4">
                                    <span className="px-3 py-1 bg-black/50 backdrop-blur-md rounded-full text-[10px] uppercase font-bold tracking-widest border border-white/10">
                                        {item.category}
                                    </span>
                                </div>
                            </Link>
                            <div className="p-6">
                                <Link href={`/items/${item.id}`} className="block">
                                    <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">{item.name}</h3>
                                </Link>
                                <p className="text-foreground/50 text-sm line-clamp-2 mb-6">{item.description}</p>
                                <div className="flex items-center justify-between">
                                    <p className="text-2xl font-black">${item.price.toFixed(2)}</p>
                                    <button className="p-3 bg-primary/10 text-primary rounded-xl hover:bg-primary hover:text-white transition-all">
                                        <ShoppingCart className="w-5 h-5" />
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            )}

            {!isLoading && filteredItems.length === 0 && (
                <div className="text-center py-32">
                    <p className="text-xl text-foreground/40 font-medium">No items found matching your search.</p>
                </div>
            )}
        </div>
    );
};

export default ItemsPage;
