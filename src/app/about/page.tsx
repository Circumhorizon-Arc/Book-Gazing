"use client";

import Image from "next/image";

export default function AboutPage() {
    return (
        <div className="container mx-auto px-4 py-16 md:px-6">
            <div className="max-w-5xl mx-auto space-y-12">
                <div className="text-center space-y-4">
                    <h1 className="text-4xl font-bold">About Book Gazing</h1>
                    <p className="text-lg text-muted-foreground">
                        India's premier destination for book lovers
                    </p>
                </div>

                {/* Hero Image */}
                {/* Hero Image */}
                <div className="w-full rounded-lg overflow-hidden shadow-xl">
                    <Image
                        src="/images/About.png"
                        alt="Book Gazing Store Interior"
                        width={0}
                        height={0}
                        sizes="100vw"
                        style={{ width: '100%', height: 'auto' }}
                    />
                </div>

                <div className="grid gap-8 md:grid-cols-2 mt-12">
                    <div className="space-y-4">
                        <h2 className="text-2xl font-semibold">Our Story</h2>
                        <p className="text-muted-foreground">
                            Founded in 2020 in Mumbai, Book Gazing began as a passion project to celebrate Indian literature
                            and make quality books accessible to readers across India. What started as a small bookshop in
                            Bandra has grown into a beloved online destination, serving book enthusiasts from Kashmir to
                            Kanyakumari. We take pride in curating a diverse collection that includes Indian classics,
                            contemporary bestsellers, and hidden literary gems.
                        </p>
                    </div>
                    <div className="space-y-4">
                        <h2 className="text-2xl font-semibold">Our Mission</h2>
                        <p className="text-muted-foreground">
                            To inspire and educate through the power of storytelling, with a special focus on promoting
                            Indian authors and literature. We believe that the right book can change a life, and we're
                            here to help you discover stories that resonate with the Indian experience while also bringing
                            you the best from around the world. Every book we stock is chosen with care and love.
                        </p>
                    </div>
                </div>

                <div className="bg-muted/30 rounded-lg p-8 mt-8">
                    <h2 className="text-2xl font-semibold mb-4">Why Choose Us?</h2>
                    <ul className="grid md:grid-cols-2 gap-4 text-muted-foreground">
                        <li className="flex items-start gap-2">
                            <span className="text-primary mt-1">✓</span>
                            <span>Curated collection of Indian and international titles</span>
                        </li>
                        <li className="flex items-start gap-2">
                            <span className="text-primary mt-1">✓</span>
                            <span>Fast delivery across India</span>
                        </li>
                        <li className="flex items-start gap-2">
                            <span className="text-primary mt-1">✓</span>
                            <span>Competitive pricing and regular offers</span>
                        </li>
                        <li className="flex items-start gap-2">
                            <span className="text-primary mt-1">✓</span>
                            <span>Dedicated customer support</span>
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    );
}
