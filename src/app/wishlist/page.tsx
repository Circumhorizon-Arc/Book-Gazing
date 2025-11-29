"use client";

import { useWishlist } from "@/context/WishlistContext";
import { BookCard } from "@/components/BookCard";
import { motion } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { ArrowLeft, Heart } from "lucide-react";

export default function WishlistPage() {
    const { wishlist } = useWishlist();

    return (
        <div className="container mx-auto px-4 py-8 md:px-6 lg:py-12">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-8"
            >
                <div className="flex items-center gap-4">
                    <Link href="/shop">
                        <Button variant="ghost" size="icon">
                            <ArrowLeft className="h-5 w-5" />
                        </Button>
                    </Link>
                    <h1 className="text-3xl font-bold tracking-tight">My Wishlist</h1>
                </div>

                {wishlist.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-16 text-center">
                        <div className="mb-4 rounded-full bg-secondary/50 p-6">
                            <Heart className="h-12 w-12 text-muted-foreground" />
                        </div>
                        <h2 className="text-2xl font-semibold">Your wishlist is empty</h2>
                        <p className="mt-2 text-muted-foreground">
                            Save items you want to read later.
                        </p>
                        <Link href="/shop" className="mt-6">
                            <Button size="lg">Browse Books</Button>
                        </Link>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                        {wishlist.map((book) => (
                            <BookCard key={book.id} book={book} />
                        ))}
                    </div>
                )}
            </motion.div>
        </div>
    );
}
