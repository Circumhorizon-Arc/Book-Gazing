"use client";

import { Package, Truck, MapPin, Clock } from "lucide-react";

export default function ShippingPage() {
    return (
        <div className="container mx-auto px-4 py-16 md:px-6">
            <div className="max-w-4xl mx-auto">
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-bold mb-4">Shipping Policy</h1>
                    <p className="text-lg text-muted-foreground">
                        Fast and reliable delivery across India
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-6 mb-12">
                    <div className="p-6 border rounded-lg">
                        <div className="flex items-center gap-3 mb-3">
                            <div className="p-2 bg-primary/10 rounded-lg text-primary">
                                <Truck className="h-6 w-6" />
                            </div>
                            <h3 className="text-xl font-semibold">Free Shipping</h3>
                        </div>
                        <p className="text-muted-foreground">
                            Enjoy free delivery on all orders above ₹500 across India.
                        </p>
                    </div>

                    <div className="p-6 border rounded-lg">
                        <div className="flex items-center gap-3 mb-3">
                            <div className="p-2 bg-primary/10 rounded-lg text-primary">
                                <Clock className="h-6 w-6" />
                            </div>
                            <h3 className="text-xl font-semibold">Quick Delivery</h3>
                        </div>
                        <p className="text-muted-foreground">
                            Most orders delivered within 3-7 business days.
                        </p>
                    </div>

                    <div className="p-6 border rounded-lg">
                        <div className="flex items-center gap-3 mb-3">
                            <div className="p-2 bg-primary/10 rounded-lg text-primary">
                                <MapPin className="h-6 w-6" />
                            </div>
                            <h3 className="text-xl font-semibold">Pan-India Coverage</h3>
                        </div>
                        <p className="text-muted-foreground">
                            We deliver to all serviceable pin codes across India.
                        </p>
                    </div>

                    <div className="p-6 border rounded-lg">
                        <div className="flex items-center gap-3 mb-3">
                            <div className="p-2 bg-primary/10 rounded-lg text-primary">
                                <Package className="h-6 w-6" />
                            </div>
                            <h3 className="text-xl font-semibold">Secure Packaging</h3>
                        </div>
                        <p className="text-muted-foreground">
                            All books are carefully packaged to prevent damage during transit.
                        </p>
                    </div>
                </div>

                <div className="space-y-8">
                    <section>
                        <h2 className="text-2xl font-semibold mb-4">Delivery Charges</h2>
                        <div className="bg-muted/30 rounded-lg p-6">
                            <ul className="space-y-3 text-muted-foreground">
                                <li className="flex items-start gap-2">
                                    <span className="text-primary mt-1">•</span>
                                    <span><strong>Orders above ₹500:</strong> Free delivery across India</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="text-primary mt-1">•</span>
                                    <span><strong>Orders below ₹500:</strong> ₹50 delivery charge</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="text-primary mt-1">•</span>
                                    <span><strong>Cash on Delivery:</strong> Additional ₹30 handling fee may apply</span>
                                </li>
                            </ul>
                        </div>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4">Delivery Timeline</h2>
                        <div className="bg-muted/30 rounded-lg p-6">
                            <ul className="space-y-3 text-muted-foreground">
                                <li className="flex items-start gap-2">
                                    <span className="text-primary mt-1">•</span>
                                    <span><strong>Metro Cities:</strong> 3-4 business days</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="text-primary mt-1">•</span>
                                    <span><strong>Tier 2 Cities:</strong> 4-6 business days</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="text-primary mt-1">•</span>
                                    <span><strong>Remote Areas:</strong> 5-7 business days</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="text-primary mt-1">•</span>
                                    <span><strong>North-East & Island Territories:</strong> 7-10 business days</span>
                                </li>
                            </ul>
                        </div>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4">Order Processing</h2>
                        <p className="text-muted-foreground mb-4">
                            Orders are processed within 24-48 hours of placement. You will receive a confirmation
                            email once your order is shipped, along with tracking details.
                        </p>
                        <p className="text-muted-foreground">
                            Orders placed on weekends or public holidays will be processed on the next business day.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4">Order Tracking</h2>
                        <p className="text-muted-foreground mb-4">
                            Once your order is shipped, you'll receive a tracking number via email and SMS.
                            You can track your order in real-time using this tracking number.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4">Delivery Partners</h2>
                        <p className="text-muted-foreground">
                            We partner with trusted courier services including Blue Dart, Delhivery, and India Post
                            to ensure safe and timely delivery of your books.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4">Contact Us</h2>
                        <p className="text-muted-foreground">
                            For any shipping-related queries, please contact us at:
                        </p>
                        <div className="mt-4 space-y-2 text-muted-foreground">
                            <p>📧 Email: support@bookgazing.in</p>
                            <p>📞 Phone: +91 22 2640 8765</p>
                            <p>🕐 Hours: Monday - Saturday, 10 AM - 7 PM IST</p>
                        </div>
                    </section>
                </div>
            </div>
        </div>
    );
}
