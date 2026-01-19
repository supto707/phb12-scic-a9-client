import Link from 'next/link';
import { ShoppingBag, Twitter, Github, Linkedin } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-secondary/50 border-t border-white/5 pt-16 pb-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                    <div className="col-span-1 md:col-span-2">
                        <Link href="/" className="flex items-center space-x-2 mb-6">
                            <ShoppingBag className="w-8 h-8 text-primary" />
                            <span className="text-2xl font-bold gradient-text">LuxeStore</span>
                        </Link>
                        <p className="text-foreground/60 max-w-sm mb-6">
                            Curating the world's finest premium products. Quality, design, and innovation delivered straight to your doorstep.
                        </p>
                        <div className="flex space-x-4">
                            <Link href="#" className="p-2 rounded-full bg-white/5 hover:bg-primary/20 transition-colors">
                                <Twitter className="w-5 h-5 text-foreground/70" />
                            </Link>
                            <Link href="#" className="p-2 rounded-full bg-white/5 hover:bg-primary/20 transition-colors">
                                <Github className="w-5 h-5 text-foreground/70" />
                            </Link>
                            <Link href="#" className="p-2 rounded-full bg-white/5 hover:bg-primary/20 transition-colors">
                                <Linkedin className="w-5 h-5 text-foreground/70" />
                            </Link>
                        </div>
                    </div>

                    <div>
                        <h4 className="text-sm font-semibold uppercase tracking-wider mb-6">Company</h4>
                        <ul className="space-y-4">
                            <li><Link href="/" className="text-foreground/60 hover:text-primary transition-colors">About Us</Link></li>
                            <li><Link href="/items" className="text-foreground/60 hover:text-primary transition-colors">Careers</Link></li>
                            <li><Link href="#" className="text-foreground/60 hover:text-primary transition-colors">Press</Link></li>
                            <li><Link href="#" className="text-foreground/60 hover:text-primary transition-colors">News</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-sm font-semibold uppercase tracking-wider mb-6">Support</h4>
                        <ul className="space-y-4">
                            <li><Link href="#" className="text-foreground/60 hover:text-primary transition-colors">Help Center</Link></li>
                            <li><Link href="#" className="text-foreground/60 hover:text-primary transition-colors">Safety Center</Link></li>
                            <li><Link href="#" className="text-foreground/60 hover:text-primary transition-colors">Community Guidelines</Link></li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-foreground/40">
                    <p>© 2026 LuxeStore Inc. All rights reserved.</p>
                    <div className="flex space-x-6 mt-4 md:mt-0">
                        <Link href="#" className="hover:text-foreground/60 transition-colors">Privacy Policy</Link>
                        <Link href="#" className="hover:text-foreground/60 transition-colors">Terms of Service</Link>
                        <Link href="#" className="hover:text-foreground/60 transition-colors">Cookie Policy</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
