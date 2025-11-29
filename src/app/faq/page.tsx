"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface FAQItem {
    question: string;
    answer: string;
}

const faqs: FAQItem[] = [
    {
        question: "How do I place an order?",
        answer: "Browse our collection, add books to your cart, and proceed to checkout. You can pay using UPI, credit/debit cards, net banking, or cash on delivery."
    },
    {
        question: "What are the delivery charges?",
        answer: "We offer free delivery on orders above ₹500. For orders below ₹500, a nominal delivery charge of ₹50 applies across India."
    },
    {
        question: "How long does delivery take?",
        answer: "Delivery typically takes 3-7 business days depending on your location. Metro cities usually receive orders within 3-4 days, while remote areas may take up to 7 days."
    },
    {
        question: "Do you deliver to all parts of India?",
        answer: "Yes, we deliver to all serviceable pin codes across India. You can check if we deliver to your area by entering your pin code at checkout."
    },
    {
        question: "Can I track my order?",
        answer: "Yes! Once your order is shipped, you'll receive a tracking number via email and SMS. You can use this to track your order in real-time."
    },
    {
        question: "What payment methods do you accept?",
        answer: "We accept all major payment methods including UPI (Google Pay, PhonePe, Paytm), credit/debit cards, net banking, and cash on delivery (COD)."
    },
    {
        question: "Is cash on delivery available?",
        answer: "Yes, COD is available for orders up to ₹5,000. A small COD handling fee of ₹30 may apply."
    },
    {
        question: "What is your return policy?",
        answer: "We accept returns within 7 days of delivery if the book is damaged or defective. Please refer to our Returns & Refunds policy for complete details."
    },
    {
        question: "How do I return a book?",
        answer: "Contact our customer support at support@bookgazing.in with your order number and reason for return. We'll arrange a pickup and process your refund once we receive the book."
    },
    {
        question: "Do you offer gift wrapping?",
        answer: "Yes! We offer complimentary gift wrapping for orders. Simply select the gift wrap option during checkout."
    },
    {
        question: "Can I cancel my order?",
        answer: "Yes, you can cancel your order before it's shipped. Once shipped, you'll need to refuse delivery or initiate a return."
    },
    {
        question: "Do you have a physical store?",
        answer: "Yes, our flagship store is located at 42, Linking Road, Bandra West, Mumbai. You're welcome to visit us during business hours (10 AM - 8 PM)."
    }
];

function FAQAccordion({ faq, index }: { faq: FAQItem; index: number }) {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="border-b border-border">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full py-4 flex items-center justify-between text-left hover:text-primary transition-colors"
            >
                <span className="font-medium pr-4">{faq.question}</span>
                <ChevronDown
                    className={`h-5 w-5 flex-shrink-0 transition-transform ${isOpen ? "rotate-180" : ""
                        }`}
                />
            </button>
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                    >
                        <p className="pb-4 text-muted-foreground">{faq.answer}</p>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

export default function FAQPage() {
    return (
        <div className="container mx-auto px-4 py-16 md:px-6">
            <div className="max-w-3xl mx-auto">
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-bold mb-4">Frequently Asked Questions</h1>
                    <p className="text-lg text-muted-foreground">
                        Find answers to common questions about ordering, delivery, and returns.
                    </p>
                </div>

                <div className="space-y-1">
                    {faqs.map((faq, index) => (
                        <FAQAccordion key={index} faq={faq} index={index} />
                    ))}
                </div>

                <div className="mt-12 p-6 bg-muted/30 rounded-lg text-center">
                    <h2 className="text-xl font-semibold mb-2">Still have questions?</h2>
                    <p className="text-muted-foreground mb-4">
                        Our customer support team is here to help.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-2 justify-center text-sm">
                        <span>📧 support@bookgazing.in</span>
                        <span className="hidden sm:inline">|</span>
                        <span>📞 +91 22 2640 8765</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
