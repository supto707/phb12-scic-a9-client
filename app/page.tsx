"use client";

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import {
  ArrowRight, CheckCircle2, ShieldCheck, Zap,
  Globe, Clock, Award, Users, Star, ArrowUpRight
} from 'lucide-react';

const LandingPage = () => {
  return (
    <div className="overflow-hidden">
      {/* 1. Hero Section */}
      <section className="relative pt-20 pb-32 md:pt-32 md:pb-52 overflow-hidden">
        <div className="container mx-auto px-4 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block py-2 px-4 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-semibold mb-6">
              New Collection 2026 is Here
            </span>
            <h1 className="text-5xl md:text-8xl font-black mb-8 leading-tight tracking-tight">
              Elegance in <span className="gradient-text">Every Detail.</span>
            </h1>
            <p className="text-foreground/60 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
              Discover a curated selection of premium goods designed to elevate your lifestyle.
              Crafted by master artisans with the finest materials known to man.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/items" className="btn-primary flex items-center group">
                Shop the Collection
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link href="/about" className="px-8 py-3 rounded-full border border-white/10 font-medium hover:bg-white/5 transition-colors">
                Learn More
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Background blobs */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/10 rounded-full blur-[120px] -z-10" />
        <div className="absolute top-1/4 -left-1/4 w-[500px] h-[500px] bg-accent/10 rounded-full blur-[100px] -z-10" />
      </section>

      {/* 2. Features Section */}
      <section className="py-32 bg-secondary/30 relative">
        <div className="container mx-auto px-4">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Unrivaled Quality</h2>
            <p className="text-foreground/60 max-w-xl mx-auto">Why discerning customers choose LuxeStore for their premium essentials.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: ShieldCheck, title: "Authenticity Guaranteed", desc: "Every item in our store comes with a certificate of authenticity and lifetime warranty." },
              { icon: Zap, title: "Lightning Fast Delivery", desc: "Global express shipping with average delivery times under 48 hours to major cities." },
              { icon: Star, title: "Curated Selection", desc: "We hand-pick every product to ensure it meets our strict standards for design and utility." }
            ].map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.2 }}
                viewport={{ once: true }}
                className="p-8 glass rounded-3xl border border-white/5 card-hover"
              >
                <div className="w-12 h-12 rounded-2xl bg-primary/20 flex items-center justify-center text-primary mb-6">
                  <feature.icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold mb-4">{feature.title}</h3>
                <p className="text-foreground/60 leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. About Section */}
      <section className="py-32 overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2">
              <h2 className="text-3xl md:text-5xl font-bold mb-8 leading-tight">Mastery in <br /> Modern Craftsmanship</h2>
              <p className="text-foreground/60 text-lg mb-8 leading-relaxed">
                Founded in 2022, LuxeStore began as a small collective of designers and engineers seeking to bridge the gap between pure luxury and functional modernism.
              </p>
              <div className="space-y-4 mb-10">
                {["Sustainably Sourced Materials", "Carbon Neutral Initiatives", "Fair Trade Partnerships"].map((item, i) => (
                  <div key={i} className="flex items-center space-x-3">
                    <CheckCircle2 className="text-primary w-5 h-5" />
                    <span className="font-medium">{item}</span>
                  </div>
                ))}
              </div>
              <Link href="/items" className="inline-flex items-center text-primary font-bold hover:underline decoration-2 underline-offset-4">
                View our inventory <ArrowUpRight className="ml-1 w-5 h-5" />
              </Link>
            </div>
            <div className="lg:w-1/2 relative">
              {/* Mock Image Placeholder */}
              <div className="aspect-square bg-gradient-to-br from-primary/20 to-secondary rounded-3xl overflow-hidden border border-white/10 relative">
                <div className="absolute inset-0 flex items-center justify-center">
                  <Globe className="w-40 h-40 text-white/5 animate-pulse" />
                </div>
              </div>
              <div className="absolute -bottom-10 -left-10 p-8 glass rounded-2xl border border-white/10 hidden md:block">
                <p className="text-4xl font-bold mb-1">99.8%</p>
                <p className="text-foreground/50 text-sm">Customer Satisfaction</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Stats Section */}
      <section className="py-20 bg-primary/5 border-y border-white/5">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
            {[
              { label: "Happy Clients", value: "25k+", icon: Users },
              { label: "Global Stores", value: "120", icon: Globe },
              { label: "Premium Items", value: "450+", icon: Award },
              { label: "Years Experience", value: "15", icon: Clock }
            ].map((stat, i) => (
              <div key={i}>
                <div className="text-primary/40 flex justify-center mb-4">
                  <stat.icon className="w-8 h-8" />
                </div>
                <p className="text-4xl font-black mb-2">{stat.value}</p>
                <p className="text-foreground/50 uppercase tracking-widest text-xs font-bold">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Testimonials */}
      <section className="py-32 bg-secondary/10">
        <div className="container mx-auto px-4">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Voice of Excellence</h2>
            <p className="text-foreground/60 max-w-xl mx-auto">What our community says about their LuxeStore experience.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: "Sarah Jenkins", role: "Interior Designer", quote: "The attention to detail in their furniture collection is absolutely breathtaking. A true game changer." },
              { name: "Marcus Chen", role: "Tech Entrepreneur", quote: "Fast shipping, impeccable packaging, and a product that exceeds expectations. Highly recommended." },
              { name: "Elena Rodriguez", role: "Art Director", quote: "Finding premium goods that aren't just 'brand names' is hard. LuxeStore curates based on merit and design." }
            ].map((t, i) => (
              <div key={i} className="p-8 glass rounded-[2.5rem] border border-white/5 relative">
                <div className="flex text-accent mb-6">
                  {[...Array(5)].map((_, star) => <Star key={star} className="w-4 h-4 fill-current" />)}
                </div>
                <p className="text-lg italic text-foreground/80 mb-8 italic">"{t.quote}"</p>
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 rounded-full bg-primary/30 flex items-center justify-center font-bold">{t.name[0]}</div>
                  <div>
                    <p className="font-bold">{t.name}</p>
                    <p className="text-xs text-foreground/40">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. FAQ Section */}
      <section className="py-32">
        <div className="container mx-auto px-4 max-w-3xl">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Common Questions</h2>
          </div>
          <div className="space-y-6">
            {[
              { q: "What is your return policy?", a: "We offer a 30-day money-back guarantee on all products, no questions asked, as long as the item is in its original condition." },
              { q: "Do you ship internationally?", a: "Yes, we ship to over 150 countries worldwide using premium express carriers like DHL and FedEx." },
              { q: "Are the products authentic?", a: "Every item on LuxeStore is 100% authentic and comes directly from the original manufacturer or authorized distributor." }
            ].map((faq, i) => (
              <div key={i} className="p-6 rounded-2xl border border-white/5 bg-white/5">
                <h4 className="text-lg font-bold mb-2">{faq.q}</h4>
                <p className="text-foreground/60">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. CTA / Newsletter */}
      <section className="py-32">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-4xl mx-auto p-12 md:p-24 glass rounded-[3rem] border border-primary/20 relative overflow-hidden">
            <div className="relative z-10 text-center">
              <h2 className="text-3xl md:text-6xl font-bold mb-8">Join the Inner Circle</h2>
              <p className="text-foreground/60 text-lg mb-10 max-w-xl mx-auto">Subscribe for exclusive access to limited drops, curated styling guides, and private member events.</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
                <input type="email" placeholder="Enter your email" className="px-6 py-4 rounded-full bg-white/5 border border-white/10 flex-grow focus:outline-none focus:border-primary transition-colors" />
                <button className="btn-primary whitespace-nowrap">Subscribe Now</button>
              </div>
            </div>
            {/* Decorative background for CTA */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-[80px] -mr-32 -mt-32" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent/10 rounded-full blur-[80px] -ml-32 -mb-32" />
          </div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
