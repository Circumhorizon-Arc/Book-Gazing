"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, BookOpen, Star, Heart, Library, Eye, Rocket, User, Sparkles, Scroll } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { BookCard } from "@/components/BookCard";
import { books, categories } from "@/lib/data";

export default function Home() {
  const featuredBooks = books.slice(0, 4);

  return (
    <div className="flex flex-col gap-16 pb-16">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-secondary to-primary/10 py-20 md:py-32">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-6"
            >
              <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
                Discover Your Next{" "}
                <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  Great Read
                </span>
              </h1>
              <p className="text-lg text-muted-foreground md:text-xl">
                Explore curated collections of bestsellers, classics, and hidden gems.
                Your literary journey starts here at Book Gazing.
              </p>
              <div className="flex flex-col gap-4 sm:flex-row">
                <Link href="/shop">
                  <Button size="lg" className="w-full sm:w-auto gap-2">
                    Start Gazing <BookOpen className="h-5 w-5" />
                  </Button>
                </Link>
                <Link href="/about">
                  <Button size="lg" variant="outline" className="w-full sm:w-auto">
                    Learn More
                  </Button>
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-2xl">
                {/* Animated gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 via-transparent to-accent/20 z-10 animate-pulse" />

                {/* Image with hover effect */}
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                  className="h-full w-full"
                >
                  <Image
                    src="https://images.unsplash.com/photo-1495446815901-a7297e633e8d?auto=format&fit=crop&q=80&w=800"
                    alt="Books collection"
                    fill
                    className="object-cover"
                    priority
                  />
                </motion.div>

                {/* Decorative elements */}
                <div className="absolute -bottom-4 -right-4 h-24 w-24 rounded-full bg-primary/30 blur-2xl" />
                <div className="absolute -top-4 -left-4 h-32 w-32 rounded-full bg-accent/20 blur-3xl" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="container mx-auto px-4 md:px-6">
        <h2 className="mb-8 text-3xl font-bold text-center">Browse Categories</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {categories.filter(c => c !== "All").map((category) => {
            const Icon = {
              "Fiction": BookOpen,
              "Non-Fiction": Library,
              "Mystery": Eye,
              "Romance": Heart,
              "Science Fiction": Rocket,
              "Biography": User,
              "Fantasy": Sparkles,
              "Classic": Scroll,
            }[category] || BookOpen;

            return (
              <Link key={category} href={`/shop?category=${category}`}>
                <motion.div
                  whileHover={{ scale: 1.05, y: -5 }}
                  whileTap={{ scale: 0.95 }}
                  className="group relative overflow-hidden rounded-2xl border bg-card p-8 text-center shadow-sm transition-all hover:shadow-md hover:border-primary/50"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                  <div className="relative z-10 flex flex-col items-center gap-4">
                    <div className="rounded-full bg-primary/10 p-4 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                      <Icon className="h-8 w-8" />
                    </div>
                    <span className="text-lg font-semibold">{category}</span>
                  </div>
                </motion.div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Featured Books */}
      <section className="container mx-auto px-4 md:px-6">
        <div className="mb-8 flex items-center justify-between">
          <h2 className="text-3xl font-bold">Trending Now</h2>
          <Link href="/shop">
            <Button variant="ghost" className="gap-1">
              View All <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {featuredBooks.map((book) => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="bg-muted/50 py-16">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h2 className="mb-12 text-3xl font-bold">Why Choose Us?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex flex-col items-center gap-4">
              <div className="p-4 bg-primary/10 rounded-full text-primary">
                <Star className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-semibold">Curated Selection</h3>
              <p className="text-muted-foreground">Hand-picked titles ensuring quality over quantity.</p>
            </div>
            <div className="flex flex-col items-center gap-4">
              <div className="p-4 bg-primary/10 rounded-full text-primary">
                <BookOpen className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-semibold">Fast Delivery</h3>
              <p className="text-muted-foreground">Get your books delivered to your doorstep in no time.</p>
            </div>
            <div className="flex flex-col items-center gap-4">
              <div className="p-4 bg-primary/10 rounded-full text-primary">
                <Heart className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-semibold">Community Loved</h3>
              <p className="text-muted-foreground">Join thousands of happy readers worldwide.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
