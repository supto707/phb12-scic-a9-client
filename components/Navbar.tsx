"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';
import { Menu, X, ShoppingBag, User, LogOut, PlusCircle } from 'lucide-react';
import { isAuthenticated, logout } from '@/lib/auth';
import { cn } from '@/lib/utils';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const pathname = usePathname();

    useEffect(() => {
        setIsLoggedIn(isAuthenticated());
    }, [pathname]);

    const navLinks = [
        { name: 'Home', href: '/' },
        { name: 'Items', href: '/items' },
    ];

    const handleLogout = () => {
        logout();
        setIsLoggedIn(false);
        window.location.href = '/';
    };

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-white/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">
                    <div className="flex items-center">
                        <Link href="/" className="flex items-center space-x-2 group">
                            <ShoppingBag className="w-8 h-8 text-primary group-hover:scale-110 transition-transform" />
                            <span className="text-2xl font-bold gradient-text">LuxeStore</span>
                        </Link>
                    </div>

                    <div className="hidden md:block">
                        <div className="ml-10 flex items-baseline space-x-8">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    href={link.href}
                                    className={cn(
                                        "px-3 py-2 rounded-md text-sm font-medium transition-colors hover:text-primary",
                                        pathname === link.href ? "text-primary" : "text-foreground/70"
                                    )}
                                >
                                    {link.name}
                                </Link>
                            ))}

                            {isLoggedIn ? (
                                <>
                                    <Link
                                        href="/add-item"
                                        className={cn(
                                            "flex items-center space-x-1 px-3 py-2 rounded-md text-sm font-medium transition-colors hover:text-primary",
                                            pathname === '/add-item' ? "text-primary" : "text-foreground/70"
                                        )}
                                    >
                                        <PlusCircle className="w-4 h-4" />
                                        <span>Add Item</span>
                                    </Link>
                                    <button
                                        onClick={handleLogout}
                                        className="flex items-center space-x-1 px-4 py-2 rounded-full bg-secondary text-sm font-medium hover:bg-white/10 transition-colors"
                                    >
                                        <LogOut className="w-4 h-4" />
                                        <span>Logout</span>
                                    </button>
                                </>
                            ) : (
                                <Link
                                    href="/login"
                                    className="flex items-center space-x-1 px-6 py-2 rounded-full bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition-all shadow-lg shadow-primary/20"
                                >
                                    <User className="w-4 h-4" />
                                    <span>Login</span>
                                </Link>
                            )}
                        </div>
                    </div>

                    <div className="md:hidden">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="p-2 rounded-md text-foreground/70 hover:text-white"
                        >
                            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile menu */}
            {isOpen && (
                <div className="md:hidden bg-background border-b border-white/10 px-4 pt-2 pb-6 space-y-2">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            onClick={() => setIsOpen(false)}
                            className={cn(
                                "block px-3 py-2 rounded-md text-base font-medium",
                                pathname === link.href ? "text-primary bg-primary/10" : "text-foreground/70 hover:bg-white/5"
                            )}
                        >
                            {link.name}
                        </Link>
                    ))}
                    {isLoggedIn ? (
                        <>
                            <Link
                                href="/add-item"
                                onClick={() => setIsOpen(false)}
                                className="flex items-center space-x-2 px-3 py-2 rounded-md text-base font-medium text-foreground/70 hover:bg-white/5"
                            >
                                <PlusCircle className="w-5 h-5" />
                                <span>Add Item</span>
                            </Link>
                            <button
                                onClick={handleLogout}
                                className="w-full flex items-center space-x-2 px-3 py-2 rounded-md text-base font-medium text-red-500 hover:bg-red-500/10"
                            >
                                <LogOut className="w-5 h-5" />
                                <span>Logout</span>
                            </button>
                        </>
                    ) : (
                        <Link
                            href="/login"
                            onClick={() => setIsOpen(false)}
                            className="flex items-center space-x-2 px-3 py-2 rounded-md text-base font-medium bg-primary text-primary-foreground"
                        >
                            <User className="w-5 h-5" />
                            <span>Login</span>
                        </Link>
                    )}
                </div>
            )}
        </nav>
    );
};

export default Navbar;
