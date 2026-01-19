"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { PlusCircle, Package, DollarSign, Image as ImageIcon, Type, Tag } from 'lucide-react';
import { toast } from 'react-hot-toast';
import { API_BASE_URL } from '@/lib/api';

const AddItemPage = () => {
    const router = useRouter();
    const [isLoading, setIsLoading] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        description: '',
        price: '',
        image: '',
        category: 'Electronics'
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);

        try {
            const res = await fetch(`${API_BASE_URL}/api/items`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });

            if (!res.ok) throw new Error("Failed to add item");

            toast.success('Product added successfully!');
            router.push('/items');
        } catch (error) {
            console.error(error);
            toast.error('Something went wrong. Please try again.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="container mx-auto px-4 py-16 flex justify-center">
            <div className="w-full max-w-2xl">
                <div className="mb-12 text-center">
                    <div className="inline-flex p-4 rounded-3xl bg-primary/10 text-primary mb-6">
                        <PlusCircle className="w-10 h-10" />
                    </div>
                    <h1 className="text-4xl font-black mb-4">Add New Luxury Item</h1>
                    <p className="text-foreground/60">Fill out the details below to expand your store's inventory.</p>
                </div>

                <form onSubmit={handleSubmit} className="glass p-8 md:p-12 rounded-[3rem] border border-white/10 space-y-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="space-y-4">
                            <label className="flex items-center text-sm font-bold text-foreground/50 uppercase tracking-widest">
                                <Type className="w-4 h-4 mr-2" /> Product Name
                            </label>
                            <input
                                type="text"
                                name="name"
                                required
                                value={formData.name}
                                onChange={handleChange}
                                placeholder="e.g. Diamond Studded Watch"
                                className="w-full px-5 py-4 bg-white/5 border border-white/10 rounded-2xl focus:outline-none focus:border-primary transition-colors text-white"
                            />
                        </div>

                        <div className="space-y-4">
                            <label className="flex items-center text-sm font-bold text-foreground/50 uppercase tracking-widest">
                                <Tag className="w-4 h-4 mr-2" /> Category
                            </label>
                            <select
                                name="category"
                                value={formData.category}
                                onChange={handleChange}
                                className="w-full px-5 py-4 bg-white/5 border border-white/10 rounded-2xl focus:outline-none focus:border-primary transition-colors text-white appearance-none cursor-pointer"
                            >
                                <option value="Electronics" className="bg-secondary">Electronics</option>
                                <option value="Accessories" className="bg-secondary">Accessories</option>
                                <option value="Furniture" className="bg-secondary">Furniture</option>
                                <option value="Apparel" className="bg-secondary">Apparel</option>
                                <option value="Lifestyle" className="bg-secondary">Lifestyle</option>
                            </select>
                        </div>
                    </div>

                    <div className="space-y-4">
                        <label className="flex items-center text-sm font-bold text-foreground/50 uppercase tracking-widest">
                            <Package className="w-4 h-4 mr-2" /> Description
                        </label>
                        <textarea
                            name="description"
                            required
                            rows={4}
                            value={formData.description}
                            onChange={handleChange}
                            placeholder="Tell the story behind this exquisite piece..."
                            className="w-full px-5 py-4 bg-white/5 border border-white/10 rounded-2xl focus:outline-none focus:border-primary transition-colors text-white resize-none"
                        />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="space-y-4">
                            <label className="flex items-center text-sm font-bold text-foreground/50 uppercase tracking-widest">
                                <DollarSign className="w-4 h-4 mr-2" /> Retail Price (USD)
                            </label>
                            <input
                                type="number"
                                step="0.01"
                                name="price"
                                required
                                value={formData.price}
                                onChange={handleChange}
                                placeholder="0.00"
                                className="w-full px-5 py-4 bg-white/5 border border-white/10 rounded-2xl focus:outline-none focus:border-primary transition-colors text-white"
                            />
                        </div>

                        <div className="space-y-4">
                            <label className="flex items-center text-sm font-bold text-foreground/50 uppercase tracking-widest">
                                <ImageIcon className="w-4 h-4 mr-2" /> Image URL
                            </label>
                            <input
                                type="url"
                                name="image"
                                value={formData.image}
                                onChange={handleChange}
                                placeholder="https://images.unsplash.com/..."
                                className="w-full px-5 py-4 bg-white/5 border border-white/10 rounded-2xl focus:outline-none focus:border-primary transition-colors text-white"
                            />
                        </div>
                    </div>

                    <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        type="submit"
                        disabled={isLoading}
                        className="w-full py-5 bg-primary text-primary-foreground rounded-2xl font-bold text-lg hover:opacity-90 transition-all shadow-xl shadow-primary/20 disabled:opacity-50 mt-8"
                    >
                        {isLoading ? 'Processing...' : 'Publish Item to Catalog'}
                    </motion.button>
                </form>
            </div>
        </div>
    );
};

export default AddItemPage;
