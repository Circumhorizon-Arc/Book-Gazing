"use client";

import { books } from "@/lib/data";
import { notFound, useParams } from "next/navigation";
import Image from "next/image";
import { Star, ShoppingCart, Heart, ArrowLeft, Check } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { motion } from "framer-motion";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { useState } from "react";
import { cn } from "@/lib/utils";

export default function BookDetailsPage() {
    const params = useParams();
    const id = params.id as string;
    const book = books.find((b) => b.id === id);
    const { addToCart } = useCart();
    const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
    const [isAdded, setIsAdded] = useState(false);

    if (!book) {
        notFound();
    }

    const handleAddToCart = () => {
        addToCart(book);
        setIsAdded(true);
        setTimeout(() => setIsAdded(false), 2000);
    };

    const toggleWishlist = () => {
        if (isInWishlist(book.id)) {
            removeFromWishlist(book.id);
        } else {
            addToWishlist(book);
        }
    };

    return (
        <div className="container mx-auto px-4 py-8 md:px-6 lg:py-12">
            <Link href="/shop" className="mb-8 inline-flex items-center text-sm text-muted-foreground hover:text-primary">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Shop
            </Link>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:gap-16">
                {/* Image Section */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="relative aspect-[3/4] overflow-hidden rounded-lg bg-secondary/20"
                >
                    <Image
                        src={book.image}
                        alt={book.title}
                        fill
                        className="object-cover"
                        priority
                    />
                </motion.div>

                {/* Info Section */}
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="flex flex-col justify-center space-y-6"
                >
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{book.title}</h1>
                        <p className="mt-2 text-xl text-muted-foreground">by {book.author}</p>
                    </div>

                    <div className="flex items-center gap-4">
                        <div className="flex items-center text-yellow-500">
                            <Star className="h-5 w-5 fill-current" />
                            <span className="ml-1 font-medium">{book.rating}</span>
                        </div>
                        <span className="text-muted-foreground">|</span>
                        <span className="text-muted-foreground">{book.reviews} Reviews</span>
                    </div>

                    <div className="text-3xl font-bold text-primary">₹{book.price.toFixed(2)}</div>

                    <p className="text-lg leading-relaxed text-muted-foreground">
                        {book.summary}
                    </p>

                    <div className="flex flex-col gap-4 sm:flex-row">
                        <Button size="lg" className="flex-1 gap-2" onClick={handleAddToCart}>
                            {isAdded ? <Check className="h-5 w-5" /> : <ShoppingCart className="h-5 w-5" />}
                            {isAdded ? "Added to Cart" : "Add to Cart"}
                        </Button>
                        <Button
                            size="lg"
                            variant="outline"
                            className="flex-1 gap-2"
                            onClick={toggleWishlist}
                        >
                            <Heart className={cn("h-5 w-5", isInWishlist(book.id) && "fill-current text-red-500")} />
                            {isInWishlist(book.id) ? "Saved" : "Wishlist"}
                        </Button>
                    </div>

                    {/* Additional Info (Mock) */}
                    <div className="mt-8 grid grid-cols-2 gap-4 border-t pt-8 text-sm">
                        <div>
                            <span className="block font-semibold text-foreground">Category</span>
                            <span className="text-muted-foreground">{book.category}</span>
                        </div>
                        <div>
                            <span className="block font-semibold text-foreground">Format</span>
                            <span className="text-muted-foreground">Hardcover</span>
                        </div>
                        <div>
                            <span className="block font-semibold text-foreground">Pages</span>
                            <span className="text-muted-foreground">320</span>
                        </div>
                        <div>
                            <span className="block font-semibold text-foreground">Language</span>
                            <span className="text-muted-foreground">English</span>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
