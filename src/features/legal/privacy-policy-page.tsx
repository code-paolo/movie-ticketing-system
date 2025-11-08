export function PrivacyPolicyPage() {
  const lastUpdated = "October 26, 2025";

  return (
    <div className="min-h-screen py-16 bg-gradient-to-br from-background via-background to-muted/10">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-block mb-4 px-4 py-2 rounded-full bg-gradient-to-r from-primary/10 to-primary/5 border border-primary/20">
            <span className="text-sm font-medium">🔒 Privacy</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
            Privacy Policy
          </h1>
          <p className="text-lg text-muted-foreground">
            Last updated: {lastUpdated}
          </p>
        </div>

        {/* Content */}
        <div className="prose prose-lg max-w-none">
          <div className="bg-card border border-border/50 rounded-lg p-8 space-y-8 shadow-sm">
            {/* Introduction */}
            <section>
              <h2 className="text-2xl font-bold mb-4">1. Introduction</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Welcome to BookTix. We are committed to protecting your personal
                information and your right to privacy. This Privacy Policy
                explains how we collect, use, disclose, and safeguard your
                information when you visit our website and use our services.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Please read this Privacy Policy carefully. If you do not agree
                with the terms of this Privacy Policy, please do not access the
                site or use our services.
              </p>
            </section>

            {/* Information We Collect */}
            <section>
              <h2 className="text-2xl font-bold mb-4">
                2. Information We Collect
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                We collect information that you provide directly to us, as well
                as information that is automatically collected when you use our
                services.
              </p>

              <div className="space-y-4">
                <div className="bg-muted/30 rounded-lg p-4">
                  <h3 className="font-semibold mb-2 flex items-center gap-2">
                    <svg
                      className="w-5 h-5 text-primary"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                      <circle cx="12" cy="7" r="4" />
                    </svg>
                    Personal Information
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-2">
                    When you register for an account or make a purchase, we
                    collect:
                  </p>
                  <ul className="text-sm text-muted-foreground space-y-1 list-disc list-inside">
                    <li>Full name</li>
                    <li>Email address</li>
                    <li>Phone number</li>
                    <li>Password (encrypted)</li>
                    <li>Billing and shipping address</li>
                    <li>Payment information (processed securely via Stripe)</li>
                  </ul>
                </div>

                <div className="bg-muted/30 rounded-lg p-4">
                  <h3 className="font-semibold mb-2 flex items-center gap-2">
                    <svg
                      className="w-5 h-5 text-primary"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <rect x="2" y="7" width="20" height="15" rx="2" ry="2" />
                      <polyline points="17 2 12 7 7 2" />
                    </svg>
                    Transaction Information
                  </h3>
                  <ul className="text-sm text-muted-foreground space-y-1 list-disc list-inside">
                    <li>Booking and purchase history</li>
                    <li>Movie selections and preferences</li>
                    <li>Showtime and seat selections</li>
                    <li>Payment method details (last 4 digits only)</li>
                    <li>Transaction dates and amounts</li>
                  </ul>
                </div>

                <div className="bg-muted/30 rounded-lg p-4">
                  <h3 className="font-semibold mb-2 flex items-center gap-2">
                    <svg
                      className="w-5 h-5 text-primary"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
                      <line x1="8" y1="21" x2="16" y2="21" />
                      <line x1="12" y1="17" x2="12" y2="21" />
                    </svg>
                    Technical Information
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-2">
                    Automatically collected when you use our services:
                  </p>
                  <ul className="text-sm text-muted-foreground space-y-1 list-disc list-inside">
                    <li>IP address and device information</li>
                    <li>Browser type and version</li>
                    <li>Operating system</li>
                    <li>Pages visited and time spent</li>
                    <li>Referring website</li>
                    <li>Cookies and similar tracking technologies</li>
                  </ul>
                </div>

                <div className="bg-muted/30 rounded-lg p-4">
                  <h3 className="font-semibold mb-2 flex items-center gap-2">
                    <svg
                      className="w-5 h-5 text-primary"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                    </svg>
                    Communication Data
                  </h3>
                  <ul className="text-sm text-muted-foreground space-y-1 list-disc list-inside">
                    <li>Support inquiries and responses</li>
                    <li>Chat logs with our AI assistant (Brook)</li>
                    <li>Email correspondence</li>
                    <li>Survey responses and feedback</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* How We Use Your Information */}
            <section>
              <h2 className="text-2xl font-bold mb-4">
                3. How We Use Your Information
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                We use your personal information for the following purposes:
              </p>
              <div className="space-y-3">
                <div className="border-l-2 border-primary/30 pl-4">
                  <h4 className="font-semibold">Service Delivery</h4>
                  <p className="text-sm text-muted-foreground">
                    To process bookings, issue tickets, and provide customer
                    support.
                  </p>
                </div>
                <div className="border-l-2 border-primary/30 pl-4">
                  <h4 className="font-semibold">Account Management</h4>
                  <p className="text-sm text-muted-foreground">
                    To create and manage your account, verify your identity, and
                    maintain your booking history.
                  </p>
                </div>
                <div className="border-l-2 border-primary/30 pl-4">
                  <h4 className="font-semibold">Payment Processing</h4>
                  <p className="text-sm text-muted-foreground">
                    To process payments securely through our payment partner,
                    Stripe.
                  </p>
                </div>
                <div className="border-l-2 border-primary/30 pl-4">
                  <h4 className="font-semibold">Communication</h4>
                  <p className="text-sm text-muted-foreground">
                    To send booking confirmations, digital tickets, updates, and
                    respond to your inquiries.
                  </p>
                </div>
                <div className="border-l-2 border-primary/30 pl-4">
                  <h4 className="font-semibold">Personalization</h4>
                  <p className="text-sm text-muted-foreground">
                    To recommend movies based on your preferences and viewing
                    history.
                  </p>
                </div>
                <div className="border-l-2 border-primary/30 pl-4">
                  <h4 className="font-semibold">Analytics and Improvement</h4>
                  <p className="text-sm text-muted-foreground">
                    To analyze usage patterns, improve our services, and enhance
                    user experience.
                  </p>
                </div>
                <div className="border-l-2 border-primary/30 pl-4">
                  <h4 className="font-semibold">Marketing</h4>
                  <p className="text-sm text-muted-foreground">
                    To send promotional offers, newsletters, and updates (you
                    can opt-out anytime).
                  </p>
                </div>
                <div className="border-l-2 border-primary/30 pl-4">
                  <h4 className="font-semibold">
                    Security and Fraud Prevention
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    To protect against unauthorized access, fraud, and other
                    security threats.
                  </p>
                </div>
                <div className="border-l-2 border-primary/30 pl-4">
                  <h4 className="font-semibold">Legal Compliance</h4>
                  <p className="text-sm text-muted-foreground">
                    To comply with applicable laws, regulations, and legal
                    processes.
                  </p>
                </div>
              </div>
            </section>

            {/* How We Share Your Information */}
            <section>
              <h2 className="text-2xl font-bold mb-4">
                4. How We Share Your Information
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                We do not sell your personal information. We may share your
                information in the following circumstances:
              </p>
              <div className="space-y-3 text-sm">
                <div className="flex items-start gap-3 p-3 bg-muted/20 rounded-lg">
                  <span className="font-semibold min-w-32">
                    Service Providers:
                  </span>
                  <span className="text-muted-foreground">
                    With trusted third-party vendors who help us operate our
                    business (payment processors, email services, analytics).
                  </span>
                </div>
                <div className="flex items-start gap-3 p-3 bg-muted/20 rounded-lg">
                  <span className="font-semibold min-w-32">
                    Theater Partners:
                  </span>
                  <span className="text-muted-foreground">
                    With theaters to facilitate ticket validation and entry.
                  </span>
                </div>
                <div className="flex items-start gap-3 p-3 bg-muted/20 rounded-lg">
                  <span className="font-semibold min-w-32">
                    Legal Requirements:
                  </span>
                  <span className="text-muted-foreground">
                    When required by law, court order, or government request.
                  </span>
                </div>
                <div className="flex items-start gap-3 p-3 bg-muted/20 rounded-lg">
                  <span className="font-semibold min-w-32">
                    Business Transfers:
                  </span>
                  <span className="text-muted-foreground">
                    In connection with a merger, acquisition, or sale of assets.
                  </span>
                </div>
                <div className="flex items-start gap-3 p-3 bg-muted/20 rounded-lg">
                  <span className="font-semibold min-w-32">
                    With Your Consent:
                  </span>
                  <span className="text-muted-foreground">
                    When you explicitly agree to share your information.
                  </span>
                </div>
              </div>
            </section>

            {/* Data Security */}
            <section>
              <h2 className="text-2xl font-bold mb-4">5. Data Security</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                We implement appropriate technical and organizational security
                measures to protect your personal information from unauthorized
                access, disclosure, alteration, or destruction.
              </p>
              <div className="bg-primary/5 border border-primary/20 rounded-lg p-4">
                <h3 className="font-semibold mb-3">
                  Security Measures Include:
                </h3>
                <ul className="text-sm text-muted-foreground space-y-2 list-disc list-inside">
                  <li>SSL/TLS encryption for data transmission</li>
                  <li>Encrypted storage of sensitive information</li>
                  <li>
                    Secure payment processing via Stripe (PCI-DSS compliant)
                  </li>
                  <li>Regular security audits and updates</li>
                  <li>Access controls and authentication measures</li>
                  <li>Employee training on data protection</li>
                </ul>
                <p className="text-sm text-muted-foreground mt-3 pt-3 border-t border-primary/20">
                  <strong>Note:</strong> While we strive to protect your
                  information, no method of transmission over the internet is
                  100% secure. We cannot guarantee absolute security.
                </p>
              </div>
            </section>

            {/* Data Retention */}
            <section>
              <h2 className="text-2xl font-bold mb-4">6. Data Retention</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                We retain your personal information for as long as necessary to
                fulfill the purposes outlined in this Privacy Policy, unless a
                longer retention period is required by law.
              </p>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between items-center p-2 border-b border-border/50">
                  <span className="text-muted-foreground">
                    Account Information:
                  </span>
                  <span className="font-medium">Until account deletion</span>
                </div>
                <div className="flex justify-between items-center p-2 border-b border-border/50">
                  <span className="text-muted-foreground">
                    Transaction Records:
                  </span>
                  <span className="font-medium">7 years (tax purposes)</span>
                </div>
                <div className="flex justify-between items-center p-2 border-b border-border/50">
                  <span className="text-muted-foreground">
                    Support Communications:
                  </span>
                  <span className="font-medium">3 years</span>
                </div>
                <div className="flex justify-between items-center p-2">
                  <span className="text-muted-foreground">Analytics Data:</span>
                  <span className="font-medium">26 months</span>
                </div>
              </div>
            </section>

            {/* Your Privacy Rights */}
            <section>
              <h2 className="text-2xl font-bold mb-4">
                7. Your Privacy Rights
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Depending on your location, you may have the following rights
                regarding your personal information:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 bg-muted/30 rounded-lg">
                  <h4 className="font-semibold mb-2 flex items-center gap-2">
                    <svg
                      className="w-4 h-4 text-primary"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                    Access
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    Request a copy of the personal information we hold about
                    you.
                  </p>
                </div>
                <div className="p-4 bg-muted/30 rounded-lg">
                  <h4 className="font-semibold mb-2 flex items-center gap-2">
                    <svg
                      className="w-4 h-4 text-primary"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                      <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                    </svg>
                    Correction
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    Request correction of inaccurate or incomplete information.
                  </p>
                </div>
                <div className="p-4 bg-muted/30 rounded-lg">
                  <h4 className="font-semibold mb-2 flex items-center gap-2">
                    <svg
                      className="w-4 h-4 text-primary"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <polyline points="3 6 5 6 21 6" />
                      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                    </svg>
                    Deletion
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    Request deletion of your personal information.
                  </p>
                </div>
                <div className="p-4 bg-muted/30 rounded-lg">
                  <h4 className="font-semibold mb-2 flex items-center gap-2">
                    <svg
                      className="w-4 h-4 text-primary"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                    </svg>
                    Restriction
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    Request restriction of processing your information.
                  </p>
                </div>
                <div className="p-4 bg-muted/30 rounded-lg">
                  <h4 className="font-semibold mb-2 flex items-center gap-2">
                    <svg
                      className="w-4 h-4 text-primary"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                      <polyline points="7 10 12 15 17 10" />
                      <line x1="12" y1="15" x2="12" y2="3" />
                    </svg>
                    Portability
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    Request transfer of your data in a portable format.
                  </p>
                </div>
                <div className="p-4 bg-muted/30 rounded-lg">
                  <h4 className="font-semibold mb-2 flex items-center gap-2">
                    <svg
                      className="w-4 h-4 text-primary"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <circle cx="12" cy="12" r="10" />
                      <line x1="15" y1="9" x2="9" y2="15" />
                      <line x1="9" y1="9" x2="15" y2="15" />
                    </svg>
                    Object
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    Object to processing of your personal information.
                  </p>
                </div>
              </div>
              <p className="text-sm text-muted-foreground mt-4">
                To exercise these rights, please contact us at{" "}
                <a
                  href="mailto:privacy@booktix.com"
                  className="text-primary hover:underline font-medium"
                >
                  privacy@booktix.com
                </a>
              </p>
            </section>

            {/* Children's Privacy */}
            <section>
              <h2 className="text-2xl font-bold mb-4">8. Children's Privacy</h2>
              <p className="text-muted-foreground leading-relaxed">
                Our services are not intended for children under 13 years of
                age. We do not knowingly collect personal information from
                children under 13. If you are a parent or guardian and believe
                your child has provided us with personal information, please
                contact us immediately.
              </p>
            </section>

            {/* Third-Party Links */}
            <section>
              <h2 className="text-2xl font-bold mb-4">9. Third-Party Links</h2>
              <p className="text-muted-foreground leading-relaxed">
                Our website may contain links to third-party websites. We are
                not responsible for the privacy practices or content of these
                external sites. We encourage you to review the privacy policies
                of any third-party sites you visit.
              </p>
            </section>

            {/* International Data Transfers */}
            <section>
              <h2 className="text-2xl font-bold mb-4">
                10. International Data Transfers
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Your information may be transferred to and processed in
                countries other than your country of residence. These countries
                may have different data protection laws. We ensure appropriate
                safeguards are in place to protect your information in
                accordance with this Privacy Policy.
              </p>
            </section>

            {/* Updates to Policy */}
            <section>
              <h2 className="text-2xl font-bold mb-4">
                11. Changes to This Privacy Policy
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                We may update this Privacy Policy from time to time to reflect
                changes in our practices or for legal, operational, or
                regulatory reasons. We will notify you of any material changes
                by posting the new Privacy Policy on this page and updating the
                "Last updated" date. We encourage you to review this Privacy
                Policy periodically.
              </p>
            </section>

            {/* Contact */}
            <section>
              <h2 className="text-2xl font-bold mb-4">12. Contact Us</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                If you have any questions, concerns, or requests regarding this
                Privacy Policy or our data practices, please contact us:
              </p>
              <div className="bg-muted/30 rounded-lg p-6 space-y-3">
                <div className="flex items-start gap-3">
                  <svg
                    className="w-5 h-5 text-primary mt-0.5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                  </svg>
                  <div>
                    <strong>Email:</strong>{" "}
                    <a
                      href="mailto:privacy@booktix.com"
                      className="text-primary hover:underline"
                    >
                      privacy@booktix.com
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <svg
                    className="w-5 h-5 text-primary mt-0.5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                  <div>
                    <strong>Phone:</strong> +1 (234) 567-890
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <svg
                    className="w-5 h-5 text-primary mt-0.5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                  <div>
                    <strong>Address:</strong> 123 Cinema Street, Movie City, MC
                    12345, United States
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>

        {/* Additional Info */}
        <div className="mt-8 p-6 bg-primary/5 border border-primary/20 rounded-lg">
          <p className="text-sm text-muted-foreground text-center">
            This Privacy Policy should be read in conjunction with our{" "}
            <a
              href="/terms"
              className="text-primary hover:underline font-medium"
            >
              Terms of Service
            </a>{" "}
            and{" "}
            <a
              href="/cookies"
              className="text-primary hover:underline font-medium"
            >
              Cookie Policy
            </a>
            .
          </p>
        </div>
      </div>
    </div>
  );
}




