"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { Book } from "@/types";

interface WishlistContextType {
    wishlist: Book[];
    addToWishlist: (book: Book) => void;
    removeFromWishlist: (bookId: string) => void;
    isInWishlist: (bookId: string) => boolean;
    clearWishlist: () => void;
}

const WishlistContext = createContext<WishlistContextType | undefined>(undefined);

export function WishlistProvider({ children }: { children: ReactNode }) {
    const [wishlist, setWishlist] = useState<Book[]>([]);

    // Load wishlist from local storage on mount
    useEffect(() => {
        const savedWishlist = localStorage.getItem("wishlist");
        if (savedWishlist) {
            try {
                setWishlist(JSON.parse(savedWishlist));
            } catch (error) {
                console.error("Failed to parse wishlist from local storage:", error);
            }
        }
    }, []);

    // Save wishlist to local storage whenever it changes
    useEffect(() => {
        localStorage.setItem("wishlist", JSON.stringify(wishlist));
    }, [wishlist]);

    const addToWishlist = (book: Book) => {
        setWishlist((prev) => {
            if (prev.some((item) => item.id === book.id)) {
                return prev;
            }
            return [...prev, book];
        });
    };

    const removeFromWishlist = (bookId: string) => {
        setWishlist((prev) => prev.filter((item) => item.id !== bookId));
    };

    const isInWishlist = (bookId: string) => {
        return wishlist.some((item) => item.id === bookId);
    };

    const clearWishlist = () => {
        setWishlist([]);
    };

    return (
        <WishlistContext.Provider
            value={{ wishlist, addToWishlist, removeFromWishlist, isInWishlist, clearWishlist }}
        >
            {children}
        </WishlistContext.Provider>
    );
}

export function useWishlist() {
    const context = useContext(WishlistContext);
    if (context === undefined) {
        throw new Error("useWishlist must be used within a WishlistProvider");
    }
    return context;
}
