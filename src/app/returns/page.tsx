"use client";

import { RotateCcw, CheckCircle, XCircle, AlertCircle } from "lucide-react";

export default function ReturnsPage() {
    return (
        <div className="container mx-auto px-4 py-16 md:px-6">
            <div className="max-w-4xl mx-auto">
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-bold mb-4">Returns & Refunds Policy</h1>
                    <p className="text-lg text-muted-foreground">
                        We want you to be completely satisfied with your purchase
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-6 mb-12">
                    <div className="p-6 border rounded-lg text-center">
                        <div className="flex justify-center mb-3">
                            <div className="p-3 bg-primary/10 rounded-full text-primary">
                                <RotateCcw className="h-6 w-6" />
                            </div>
                        </div>
                        <h3 className="font-semibold mb-2">7-Day Returns</h3>
                        <p className="text-sm text-muted-foreground">
                            Return damaged or defective books within 7 days
                        </p>
                    </div>

                    <div className="p-6 border rounded-lg text-center">
                        <div className="flex justify-center mb-3">
                            <div className="p-3 bg-primary/10 rounded-full text-primary">
                                <CheckCircle className="h-6 w-6" />
                            </div>
                        </div>
                        <h3 className="font-semibold mb-2">Easy Process</h3>
                        <p className="text-sm text-muted-foreground">
                            Simple return process with free pickup
                        </p>
                    </div>

                    <div className="p-6 border rounded-lg text-center">
                        <div className="flex justify-center mb-3">
                            <div className="p-3 bg-primary/10 rounded-full text-primary">
                                <AlertCircle className="h-6 w-6" />
                            </div>
                        </div>
                        <h3 className="font-semibold mb-2">Quick Refunds</h3>
                        <p className="text-sm text-muted-foreground">
                            Refunds processed within 5-7 business days
                        </p>
                    </div>
                </div>

                <div className="space-y-8">
                    <section>
                        <h2 className="text-2xl font-semibold mb-4">Return Eligibility</h2>
                        <div className="space-y-4">
                            <div className="bg-green-50 dark:bg-green-950/20 border border-green-200 dark:border-green-900 rounded-lg p-4">
                                <div className="flex items-start gap-3">
                                    <CheckCircle className="h-5 w-5 text-green-600 dark:text-green-400 mt-0.5 flex-shrink-0" />
                                    <div>
                                        <h3 className="font-semibold text-green-900 dark:text-green-100 mb-2">
                                            We Accept Returns For:
                                        </h3>
                                        <ul className="space-y-2 text-sm text-green-800 dark:text-green-200">
                                            <li>• Books received in damaged condition</li>
                                            <li>• Books with manufacturing defects (torn pages, missing pages, etc.)</li>
                                            <li>• Wrong book delivered</li>
                                            <li>• Books received in poor quality</li>
                                        </ul>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-900 rounded-lg p-4">
                                <div className="flex items-start gap-3">
                                    <XCircle className="h-5 w-5 text-red-600 dark:text-red-400 mt-0.5 flex-shrink-0" />
                                    <div>
                                        <h3 className="font-semibold text-red-900 dark:text-red-100 mb-2">
                                            We Cannot Accept Returns For:
                                        </h3>
                                        <ul className="space-y-2 text-sm text-red-800 dark:text-red-200">
                                            <li>• Books in used or read condition</li>
                                            <li>• Books with damaged or missing original packaging</li>
                                            <li>• Books returned after 7 days of delivery</li>
                                            <li>• Change of mind or incorrect order placed by customer</li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4">How to Return</h2>
                        <div className="bg-muted/30 rounded-lg p-6">
                            <ol className="space-y-4 text-muted-foreground">
                                <li className="flex gap-3">
                                    <span className="font-semibold text-primary">1.</span>
                                    <span>Contact our customer support at <strong>support@bookgazing.in</strong> or call <strong>+91 22 2640 8765</strong> within 7 days of delivery</span>
                                </li>
                                <li className="flex gap-3">
                                    <span className="font-semibold text-primary">2.</span>
                                    <span>Provide your order number and reason for return with photos of the damaged/defective book</span>
                                </li>
                                <li className="flex gap-3">
                                    <span className="font-semibold text-primary">3.</span>
                                    <span>Our team will verify the issue and approve the return request</span>
                                </li>
                                <li className="flex gap-3">
                                    <span className="font-semibold text-primary">4.</span>
                                    <span>We'll arrange a free pickup from your address (no need to ship it yourself)</span>
                                </li>
                                <li className="flex gap-3">
                                    <span className="font-semibold text-primary">5.</span>
                                    <span>Once we receive and verify the returned book, your refund will be processed</span>
                                </li>
                            </ol>
                        </div>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4">Refund Process</h2>
                        <div className="bg-muted/30 rounded-lg p-6 space-y-4 text-muted-foreground">
                            <p>
                                Once your return is received and inspected, we will send you an email notification
                                about the approval or rejection of your refund.
                            </p>
                            <p>
                                If approved, your refund will be processed and credited to your original payment method
                                within 5-7 business days.
                            </p>
                            <ul className="space-y-2 ml-4">
                                <li>• <strong>UPI/Wallet:</strong> 2-3 business days</li>
                                <li>• <strong>Credit/Debit Card:</strong> 5-7 business days</li>
                                <li>• <strong>Net Banking:</strong> 5-7 business days</li>
                                <li>• <strong>Cash on Delivery:</strong> Bank transfer within 7-10 business days (bank details required)</li>
                            </ul>
                        </div>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4">Exchange Policy</h2>
                        <p className="text-muted-foreground mb-4">
                            We currently do not offer direct exchanges. If you receive a damaged or wrong book,
                            please return it for a refund and place a new order for the correct book.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4">Cancellation Policy</h2>
                        <div className="bg-muted/30 rounded-lg p-6 text-muted-foreground">
                            <p className="mb-3">
                                You can cancel your order before it's shipped at no charge. Once the order is shipped,
                                you can either:
                            </p>
                            <ul className="space-y-2 ml-4">
                                <li>• Refuse delivery when the courier arrives, or</li>
                                <li>• Accept delivery and initiate a return as per our return policy</li>
                            </ul>
                        </div>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4">Contact Us</h2>
                        <p className="text-muted-foreground mb-4">
                            For any questions about returns or refunds, please reach out to us:
                        </p>
                        <div className="space-y-2 text-muted-foreground">
                            <p>📧 Email: support@bookgazing.in</p>
                            <p>📞 Phone: +91 22 2640 8765</p>
                            <p>🕐 Hours: Monday - Saturday, 10 AM - 7 PM IST</p>
                            <p>📍 Address: 42, Linking Road, Bandra West, Mumbai, Maharashtra 400050</p>
                        </div>
                    </section>
                </div>
            </div>
        </div>
    );
}
