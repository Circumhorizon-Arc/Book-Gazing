"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { books, categories } from "@/lib/data";
import { BookCard } from "@/components/BookCard";
import { Button } from "@/components/ui/Button";
import { motion } from "framer-motion";
import { Search, BookOpen, Sparkles, ChevronLeft, ChevronRight } from "lucide-react";

const BOOKS_PER_PAGE_1 = 15; // First page
const BOOKS_PER_PAGE_2 = 10; // Second page

function ShopContent() {
    const searchParams = useSearchParams();
    const searchQuery = searchParams.get("search") || "";
    const categoryParam = searchParams.get("category");
    const [selectedCategory, setSelectedCategory] = useState<string>(categoryParam || "All");
    const [currentPage, setCurrentPage] = useState(1);

    // Update category when URL param changes
    useEffect(() => {
        if (categoryParam) {
            setSelectedCategory(categoryParam);
        } else if (!searchQuery) {
            setSelectedCategory("All");
        }
    }, [categoryParam, searchQuery]);

    // Reset category and page when search query changes
    useEffect(() => {
        if (searchQuery) {
            setSelectedCategory("All");
            setCurrentPage(1);
        }
    }, [searchQuery]);

    // Reset to page 1 when category changes
    useEffect(() => {
        setCurrentPage(1);
    }, [selectedCategory]);

    const filteredBooks = books.filter((book) => {
        const matchesCategory = selectedCategory === "All" || book.category === selectedCategory;
        const matchesSearch = !searchQuery ||
            book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            book.author.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    // Calculate pagination
    const totalBooks = filteredBooks.length;
    const booksOnPage1 = Math.min(BOOKS_PER_PAGE_1, totalBooks);
    const booksOnPage2 = Math.max(0, totalBooks - BOOKS_PER_PAGE_1);
    const totalPages = booksOnPage2 > 0 ? 2 : 1;

    // Get books for current page
    const getCurrentPageBooks = () => {
        if (currentPage === 1) {
            return filteredBooks.slice(0, BOOKS_PER_PAGE_1);
        } else {
            return filteredBooks.slice(BOOKS_PER_PAGE_1, BOOKS_PER_PAGE_1 + BOOKS_PER_PAGE_2);
        }
    };

    const paginatedBooks = getCurrentPageBooks();

    // Get book count for each category
    const getCategoryCount = (category: string) => {
        if (category === "All") return books.length;
        return books.filter(book => book.category === category).length;
    };

    return (
        <div className="container mx-auto px-4 py-8 md:px-6 lg:py-12">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-8"
            >
                <div>
                    <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Browse Books</h1>
                    <p className="mt-2 text-muted-foreground">
                        Discover your next great read from our curated collection.
                    </p>
                    {searchQuery && (
                        <div className="mt-4 flex items-center gap-2 text-sm text-muted-foreground">
                            <Search className="h-4 w-4" />
                            <span>Showing results for: <strong className="text-foreground">{searchQuery}</strong></span>
                        </div>
                    )}
                </div>

                {/* Main Content with Sidebar */}
                <div className="flex flex-col md:flex-row gap-8">
                    {/* Vertical Category Sidebar */}
                    <aside className="md:w-72 flex-shrink-0">
                        <div className="sticky top-4">
                            <div className="rounded-lg border bg-card shadow-sm p-6">
                                <div className="flex items-center gap-2 mb-6">
                                    <BookOpen className="h-5 w-5 text-primary" />
                                    <h2 className="text-lg font-semibold">Categories</h2>
                                </div>

                                <div className="space-y-2">
                                    {/* All Books Category */}
                                    <button
                                        onClick={() => setSelectedCategory("All")}
                                        className={`w-full flex items-center justify-between px-4 py-3 rounded-lg text-left transition-all ${selectedCategory === "All"
                                            ? "bg-primary text-primary-foreground shadow-md"
                                            : "hover:bg-muted/50"
                                            }`}
                                    >
                                        <div className="flex items-center gap-3">
                                            <Sparkles className={`h-4 w-4 ${selectedCategory === "All" ? "text-primary-foreground" : "text-primary"}`} />
                                            <span className="font-medium">All Books</span>
                                        </div>
                                        <span className={`text-xs px-2 py-1 rounded-full ${selectedCategory === "All"
                                            ? "bg-primary-foreground/20 text-primary-foreground"
                                            : "bg-muted text-muted-foreground"
                                            }`}>
                                            {getCategoryCount("All")}
                                        </span>
                                    </button>

                                    {/* Divider */}
                                    <div className="border-t my-3"></div>

                                    {/* Individual Categories */}
                                    {categories.map((category) => (
                                        <button
                                            key={category}
                                            onClick={() => setSelectedCategory(category)}
                                            className={`w-full flex items-center justify-between px-4 py-3 rounded-lg text-left transition-all ${selectedCategory === category
                                                ? "bg-primary text-primary-foreground shadow-md"
                                                : "hover:bg-muted/50"
                                                }`}
                                        >
                                            <span className={`font-medium ${selectedCategory === category ? "text-primary-foreground" : "text-foreground"
                                                }`}>
                                                {category}
                                            </span>
                                            <span className={`text-xs px-2 py-1 rounded-full ${selectedCategory === category
                                                ? "bg-primary-foreground/20 text-primary-foreground"
                                                : "bg-muted text-muted-foreground"
                                                }`}>
                                                {getCategoryCount(category)}
                                            </span>
                                        </button>
                                    ))}
                                </div>

                                {/* Results Summary */}
                                <div className="mt-6 pt-4 border-t">
                                    <p className="text-sm text-muted-foreground">
                                        Showing <strong className="text-foreground">{paginatedBooks.length}</strong> of <strong className="text-foreground">{filteredBooks.length}</strong> {filteredBooks.length === 1 ? 'book' : 'books'}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </aside>

                    {/* Books Grid */}
                    <div className="flex-1">
                        {paginatedBooks.length > 0 ? (
                            <>
                                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                                    {paginatedBooks.map((book) => (
                                        <BookCard key={book.id} book={book} />
                                    ))}
                                </div>

                                {/* Pagination */}
                                {totalPages > 1 && (
                                    <div className="mt-12 flex items-center justify-center gap-4">
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            onClick={() => setCurrentPage(1)}
                                            disabled={currentPage === 1}
                                            className="gap-2"
                                        >
                                            <ChevronLeft className="h-4 w-4" />
                                            Previous
                                        </Button>

                                        <div className="flex items-center gap-2">
                                            <button
                                                onClick={() => setCurrentPage(1)}
                                                className={`h-10 w-10 rounded-lg font-medium transition-all ${currentPage === 1
                                                    ? "bg-primary text-primary-foreground shadow-md"
                                                    : "bg-muted hover:bg-muted/80"
                                                    }`}
                                            >
                                                1
                                            </button>
                                            <button
                                                onClick={() => setCurrentPage(2)}
                                                className={`h-10 w-10 rounded-lg font-medium transition-all ${currentPage === 2
                                                    ? "bg-primary text-primary-foreground shadow-md"
                                                    : "bg-muted hover:bg-muted/80"
                                                    }`}
                                            >
                                                2
                                            </button>
                                        </div>

                                        <Button
                                            variant="outline"
                                            size="sm"
                                            onClick={() => setCurrentPage(2)}
                                            disabled={currentPage === 2}
                                            className="gap-2"
                                        >
                                            Next
                                            <ChevronRight className="h-4 w-4" />
                                        </Button>
                                    </div>
                                )}
                            </>
                        ) : (
                            <div className="flex flex-col items-center justify-center py-16 text-center">
                                <p className="text-xl font-semibold text-muted-foreground">
                                    {searchQuery ? `No books found for "${searchQuery}"` : "No books found in this category."}
                                </p>
                                <Button
                                    variant="outline"
                                    className="mt-4"
                                    onClick={() => setSelectedCategory("All")}
                                >
                                    View All Books
                                </Button>
                            </div>
                        )}
                    </div>
                </div>
            </motion.div>
        </div>
    );
}

export default function ShopPage() {
    return (
        <Suspense fallback={<div className="container mx-auto px-4 py-8 text-center">Loading...</div>}>
            <ShopContent />
        </Suspense>
    );
}
