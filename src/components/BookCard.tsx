"use client";

import { Book } from "@/types";
import Image from "next/image";
import Link from "next/link";
import { Star, ShoppingCart, Heart } from "lucide-react";
import { Button } from "./ui/Button";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { cn } from "@/lib/utils";

interface BookCardProps {
    book: Book;
}

export function BookCard({ book }: BookCardProps) {
    const { addToCart } = useCart();
    const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();

    const toggleWishlist = (e: React.MouseEvent) => {
        e.preventDefault(); // Prevent navigation to details page
        if (isInWishlist(book.id)) {
            removeFromWishlist(book.id);
        } else {
            addToWishlist(book);
        }
    };

    const handleAddToCart = (e: React.MouseEvent) => {
        e.preventDefault(); // Prevent navigation
        addToCart(book);
    };

    return (
        <Link href={`/book/${book.id}`} className="group relative flex flex-col overflow-hidden rounded-lg border bg-card transition-all hover:shadow-lg">
            <div className="relative aspect-[3/4] overflow-hidden bg-secondary/20">
                <Image
                    src={book.image}
                    alt={book.title}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
                {book.isNew && (
                    <span className="absolute left-2 top-2 rounded-full bg-primary px-2 py-1 text-xs font-bold text-primary-foreground">
                        NEW
                    </span>
                )}
                <button
                    onClick={toggleWishlist}
                    className="absolute right-2 top-2 rounded-full bg-background/80 p-2 text-muted-foreground backdrop-blur-sm transition-colors hover:bg-background hover:text-red-500"
                >
                    <Heart className={cn("h-4 w-4", isInWishlist(book.id) && "fill-current text-red-500")} />
                </button>
            </div>
            <div className="flex flex-1 flex-col p-4">
                <div className="mb-2 flex items-center justify-between">
                    <span className="text-xs font-medium text-muted-foreground">{book.category}</span>
                    <div className="flex items-center text-yellow-500">
                        <Star className="h-3 w-3 fill-current" />
                        <span className="ml-1 text-xs font-medium">{book.rating}</span>
                    </div>
                </div>
                <h3 className="line-clamp-1 text-lg font-semibold group-hover:text-primary">{book.title}</h3>
                <p className="line-clamp-1 text-sm text-muted-foreground">{book.author}</p>
                <div className="mt-auto flex items-center justify-between pt-4">
                    <span className="text-lg font-bold text-primary">₹{book.price.toFixed(2)}</span>
                    <Button size="sm" className="gap-2" onClick={handleAddToCart}>
                        <ShoppingCart className="h-4 w-4" /> Add
                    </Button>
                </div>
            </div>
        </Link>
    );
}
