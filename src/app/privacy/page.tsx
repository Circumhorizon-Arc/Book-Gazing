"use client";

import { Shield, Lock, Eye, UserCheck } from "lucide-react";

export default function PrivacyPage() {
    return (
        <div className="container mx-auto px-4 py-16 md:px-6">
            <div className="max-w-4xl mx-auto">
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-bold mb-4">Privacy Policy</h1>
                    <p className="text-lg text-muted-foreground">
                        Your privacy is important to us
                    </p>
                    <p className="text-sm text-muted-foreground mt-2">
                        Last updated: November 2025
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-6 mb-12">
                    <div className="p-6 border rounded-lg">
                        <div className="flex items-center gap-3 mb-3">
                            <div className="p-2 bg-primary/10 rounded-lg text-primary">
                                <Shield className="h-6 w-6" />
                            </div>
                            <h3 className="text-lg font-semibold">Data Protection</h3>
                        </div>
                        <p className="text-sm text-muted-foreground">
                            We protect your personal information with industry-standard security measures.
                        </p>
                    </div>

                    <div className="p-6 border rounded-lg">
                        <div className="flex items-center gap-3 mb-3">
                            <div className="p-2 bg-primary/10 rounded-lg text-primary">
                                <Lock className="h-6 w-6" />
                            </div>
                            <h3 className="text-lg font-semibold">Secure Transactions</h3>
                        </div>
                        <p className="text-sm text-muted-foreground">
                            All payment information is encrypted and processed securely.
                        </p>
                    </div>

                    <div className="p-6 border rounded-lg">
                        <div className="flex items-center gap-3 mb-3">
                            <div className="p-2 bg-primary/10 rounded-lg text-primary">
                                <Eye className="h-6 w-6" />
                            </div>
                            <h3 className="text-lg font-semibold">Transparency</h3>
                        </div>
                        <p className="text-sm text-muted-foreground">
                            We're transparent about what data we collect and how we use it.
                        </p>
                    </div>

                    <div className="p-6 border rounded-lg">
                        <div className="flex items-center gap-3 mb-3">
                            <div className="p-2 bg-primary/10 rounded-lg text-primary">
                                <UserCheck className="h-6 w-6" />
                            </div>
                            <h3 className="text-lg font-semibold">Your Control</h3>
                        </div>
                        <p className="text-sm text-muted-foreground">
                            You have full control over your personal data and can request deletion anytime.
                        </p>
                    </div>
                </div>

                <div className="space-y-8">
                    <section>
                        <h2 className="text-2xl font-semibold mb-4">Information We Collect</h2>
                        <div className="bg-muted/30 rounded-lg p-6 space-y-4 text-muted-foreground">
                            <div>
                                <h3 className="font-semibold text-foreground mb-2">Personal Information</h3>
                                <p>When you create an account or place an order, we collect:</p>
                                <ul className="mt-2 space-y-1 ml-4">
                                    <li>• Name and contact information (email, phone number)</li>
                                    <li>• Delivery address</li>
                                    <li>• Payment information (processed securely through payment gateways)</li>
                                </ul>
                            </div>
                            <div>
                                <h3 className="font-semibold text-foreground mb-2">Usage Information</h3>
                                <p>We automatically collect certain information when you use our website:</p>
                                <ul className="mt-2 space-y-1 ml-4">
                                    <li>• Browser type and version</li>
                                    <li>• IP address and location data</li>
                                    <li>• Pages visited and time spent on our site</li>
                                    <li>• Device information</li>
                                </ul>
                            </div>
                        </div>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4">How We Use Your Information</h2>
                        <div className="bg-muted/30 rounded-lg p-6">
                            <ul className="space-y-3 text-muted-foreground">
                                <li className="flex items-start gap-2">
                                    <span className="text-primary mt-1">•</span>
                                    <span><strong>Order Processing:</strong> To process and deliver your orders</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="text-primary mt-1">•</span>
                                    <span><strong>Communication:</strong> To send order updates, shipping notifications, and customer support</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="text-primary mt-1">•</span>
                                    <span><strong>Personalization:</strong> To provide personalized book recommendations</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="text-primary mt-1">•</span>
                                    <span><strong>Marketing:</strong> To send promotional offers and newsletters (you can opt-out anytime)</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="text-primary mt-1">•</span>
                                    <span><strong>Improvement:</strong> To improve our website and services</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="text-primary mt-1">•</span>
                                    <span><strong>Security:</strong> To prevent fraud and maintain security</span>
                                </li>
                            </ul>
                        </div>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4">Information Sharing</h2>
                        <p className="text-muted-foreground mb-4">
                            We do not sell or rent your personal information to third parties. We may share your
                            information only in the following circumstances:
                        </p>
                        <div className="bg-muted/30 rounded-lg p-6">
                            <ul className="space-y-3 text-muted-foreground">
                                <li className="flex items-start gap-2">
                                    <span className="text-primary mt-1">•</span>
                                    <span><strong>Service Providers:</strong> With courier partners for delivery, payment processors for transactions</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="text-primary mt-1">•</span>
                                    <span><strong>Legal Requirements:</strong> When required by law or to protect our rights</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="text-primary mt-1">•</span>
                                    <span><strong>Business Transfers:</strong> In case of merger, acquisition, or sale of assets</span>
                                </li>
                            </ul>
                        </div>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4">Data Security</h2>
                        <p className="text-muted-foreground mb-4">
                            We implement appropriate technical and organizational measures to protect your personal
                            information against unauthorized access, alteration, disclosure, or destruction. This includes:
                        </p>
                        <div className="bg-muted/30 rounded-lg p-6">
                            <ul className="space-y-2 text-muted-foreground ml-4">
                                <li>• SSL encryption for data transmission</li>
                                <li>• Secure payment gateways compliant with PCI DSS standards</li>
                                <li>• Regular security audits and updates</li>
                                <li>• Restricted access to personal information</li>
                            </ul>
                        </div>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4">Cookies</h2>
                        <p className="text-muted-foreground mb-4">
                            We use cookies and similar technologies to enhance your browsing experience, analyze site
                            traffic, and personalize content. You can control cookies through your browser settings.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4">Your Rights</h2>
                        <div className="bg-muted/30 rounded-lg p-6">
                            <p className="text-muted-foreground mb-3">You have the right to:</p>
                            <ul className="space-y-2 text-muted-foreground ml-4">
                                <li>• Access your personal information</li>
                                <li>• Correct inaccurate or incomplete data</li>
                                <li>• Request deletion of your data</li>
                                <li>• Opt-out of marketing communications</li>
                                <li>• Withdraw consent for data processing</li>
                                <li>• Request data portability</li>
                            </ul>
                            <p className="text-muted-foreground mt-4">
                                To exercise these rights, please contact us at support@bookgazing.in
                            </p>
                        </div>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4">Data Retention</h2>
                        <p className="text-muted-foreground">
                            We retain your personal information for as long as necessary to fulfill the purposes outlined
                            in this privacy policy, comply with legal obligations, resolve disputes, and enforce our agreements.
                            You can request deletion of your account and data at any time.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4">Children's Privacy</h2>
                        <p className="text-muted-foreground">
                            Our services are not directed to children under 13 years of age. We do not knowingly collect
                            personal information from children under 13. If you believe we have collected information from
                            a child under 13, please contact us immediately.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4">Changes to This Policy</h2>
                        <p className="text-muted-foreground">
                            We may update this privacy policy from time to time. We will notify you of any changes by
                            posting the new policy on this page and updating the "Last updated" date. We encourage you
                            to review this policy periodically.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4">Contact Us</h2>
                        <p className="text-muted-foreground mb-4">
                            If you have any questions about this Privacy Policy, please contact us:
                        </p>
                        <div className="bg-muted/30 rounded-lg p-6 space-y-2 text-muted-foreground">
                            <p><strong>Book Gazing</strong></p>
                            <p>📧 Email: support@bookgazing.in</p>
                            <p>📞 Phone: +91 22 2640 8765</p>
                            <p>📍 Address: 42, Linking Road, Bandra West, Mumbai, Maharashtra 400050, India</p>
                            <p>🕐 Hours: Monday - Saturday, 10 AM - 7 PM IST</p>
                        </div>
                    </section>
                </div>
            </div>
        </div>
    );
}
