"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

export default function CheckoutPage() {
    const { items, totalPrice, clearCart } = useCart();
    const router = useRouter();
    const [isProcessing, setIsProcessing] = useState(false);

    if (items.length === 0) {
        return (
            <div className="container mx-auto px-4 py-24 text-center">
                <h1 className="text-2xl font-bold mb-4">Your cart is empty</h1>
                <Button onClick={() => router.push("/shop")}>Go Shopping</Button>
            </div>
        );
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsProcessing(true);
        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 2000));
        clearCart();
        router.push("/?success=true"); // Or a success page
    };

    return (
        <div className="container mx-auto px-4 py-8 md:px-6 max-w-4xl">
            <h1 className="mb-8 text-3xl font-bold">Checkout</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Form */}
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="space-y-4">
                        <h2 className="text-xl font-semibold">Shipping Information</h2>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <label className="text-sm font-medium">First Name</label>
                                <Input required placeholder="John" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium">Last Name</label>
                                <Input required placeholder="Doe" />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Address</label>
                            <Input required placeholder="123 Main St" />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <label className="text-sm font-medium">City</label>
                                <Input required placeholder="New York" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium">Zip Code</label>
                                <Input required placeholder="10001" />
                            </div>
                        </div>
                    </div>

                    <div className="space-y-4">
                        <h2 className="text-xl font-semibold">Payment Details</h2>
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Card Number</label>
                            <Input required placeholder="0000 0000 0000 0000" />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <label className="text-sm font-medium">Expiry</label>
                                <Input required placeholder="MM/YY" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium">CVC</label>
                                <Input required placeholder="123" />
                            </div>
                        </div>
                    </div>

                    <Button type="submit" className="w-full" size="lg" isLoading={isProcessing}>
                        Place Order (₹{totalPrice.toFixed(2)})
                    </Button>
                </form>

                {/* Order Summary */}
                <div className="rounded-lg border bg-muted/30 p-6 h-fit">
                    <h2 className="mb-4 text-lg font-semibold">Order Summary</h2>
                    <div className="space-y-4">
                        {items.map((item) => (
                            <div key={item.id} className="flex justify-between text-sm">
                                <span>{item.title} x {item.quantity}</span>
                                <span className="font-medium">₹{(item.price * item.quantity).toFixed(2)}</span>
                            </div>
                        ))}
                        <div className="border-t pt-4 flex justify-between font-bold text-lg">
                            <span>Total</span>
                            <span>₹{totalPrice.toFixed(2)}</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
