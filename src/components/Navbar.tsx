"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ShoppingCart, Heart, User, Search, Menu, X } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/Button";
import { Input } from "./ui/Input";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import { useWishlist } from "@/context/WishlistContext";
import { cn } from "@/lib/utils";

export function Navbar() {
    const pathname = usePathname();
    const router = useRouter();
    const { totalItems } = useCart();
    const { wishlist } = useWishlist();
    const { user, logout } = useAuth();
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");

    const navLinks = [
        { href: "/", label: "Home" },
        { href: "/shop", label: "Shop" },
        { href: "/about", label: "About" },
        { href: "/contact", label: "Contact" },
    ];

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            router.push(`/shop?search=${encodeURIComponent(searchQuery.trim())}`);
            setSearchQuery("");
            setIsMenuOpen(false);
        }
    };

    return (
        <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-md">
            <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
                {/* Logo */}
                <Link href="/" className="flex items-center gap-2 text-xl font-bold text-primary">
                    <span className="text-2xl">📖</span>
                    <span>Book Gazing</span>
                </Link>

                {/* Desktop Nav */}
                <nav className="hidden md:flex items-center gap-6">
                    {navLinks.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            className={cn(
                                "text-sm font-medium transition-colors hover:text-primary",
                                pathname === link.href ? "text-primary" : "text-muted-foreground"
                            )}
                        >
                            {link.label}
                        </Link>
                    ))}
                </nav>

                {/* Search & Icons */}
                <div className="hidden md:flex items-center gap-4">
                    <form onSubmit={handleSearch} className="relative w-64">
                        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                        <Input
                            type="search"
                            placeholder="Search books..."
                            className="pl-9 bg-muted/50 focus:bg-background"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </form>

                    <div className="flex items-center gap-2">
                        <Link href="/wishlist">
                            <Button variant="ghost" size="icon" aria-label="Wishlist" className="relative">
                                <Heart className="h-5 w-5" />
                                {wishlist.length > 0 && (
                                    <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
                                        {wishlist.length}
                                    </span>
                                )}
                            </Button>
                        </Link>

                        <Link href="/cart">
                            <Button variant="ghost" size="icon" aria-label="Cart" className="relative">
                                <ShoppingCart className="h-5 w-5" />
                                {totalItems > 0 && (
                                    <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
                                        {totalItems}
                                    </span>
                                )}
                            </Button>
                        </Link>

                        {user ? (
                            <div className="flex items-center gap-2">
                                <span className="text-sm font-medium hidden lg:inline-block">Hi, {user.name}</span>
                                <Button variant="ghost" size="sm" onClick={logout}>
                                    Logout
                                </Button>
                            </div>
                        ) : (
                            <Link href="/login">
                                <Button variant="ghost" size="icon" aria-label="Login">
                                    <User className="h-5 w-5" />
                                </Button>
                            </Link>
                        )}
                    </div>
                </div>

                {/* Mobile Menu Toggle */}
                <Button
                    variant="ghost"
                    size="icon"
                    className="md:hidden"
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                >
                    {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                </Button>
            </div>

            {/* Mobile Menu */}
            {isMenuOpen && (
                <div className="md:hidden border-t bg-background p-4">
                    <form onSubmit={handleSearch} className="mb-4 relative">
                        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                        <Input
                            type="search"
                            placeholder="Search books..."
                            className="pl-9 bg-muted/50"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </form>
                    <nav className="flex flex-col gap-4">
                        {navLinks.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                className={cn(
                                    "text-sm font-medium transition-colors hover:text-primary",
                                    pathname === link.href ? "text-primary" : "text-muted-foreground"
                                )}
                                onClick={() => setIsMenuOpen(false)}
                            >
                                {link.label}
                            </Link>
                        ))}
                        <div className="flex items-center gap-4 mt-4 pt-4 border-t">
                            <Link href="/cart" className="flex items-center gap-2 text-sm font-medium" onClick={() => setIsMenuOpen(false)}>
                                <ShoppingCart className="h-5 w-5" />
                                Cart ({totalItems})
                            </Link>
                            <Link href="/wishlist" className="flex items-center gap-2 text-sm font-medium" onClick={() => setIsMenuOpen(false)}>
                                <Heart className="h-5 w-5" />
                                Wishlist ({wishlist.length})
                            </Link>
                        </div>
                        {user ? (
                            <Button variant="outline" className="w-full mt-2" onClick={() => { logout(); setIsMenuOpen(false); }}>Logout</Button>
                        ) : (
                            <Link href="/login" onClick={() => setIsMenuOpen(false)}>
                                <Button className="w-full mt-2">Login</Button>
                            </Link>
                        )}
                    </nav>
                </div>
            )}
        </header>
    );
}
