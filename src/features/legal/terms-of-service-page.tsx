export function TermsOfServicePage() {
  const lastUpdated = "October 26, 2025";

  return (
    <div className="min-h-screen py-16 bg-gradient-to-br from-background via-background to-muted/10">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-block mb-4 px-4 py-2 rounded-full bg-gradient-to-r from-primary/10 to-primary/5 border border-primary/20">
            <span className="text-sm font-medium">📜 Legal</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
            Terms of Service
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
              <p className="text-muted-foreground leading-relaxed">
                Welcome to BookTix! These Terms of Service ("Terms") govern your
                access to and use of BookTix's website, mobile applications, and
                services (collectively, the "Service"). By accessing or using
                the Service, you agree to be bound by these Terms. If you do not
                agree to these Terms, please do not use the Service.
              </p>
            </section>

            {/* Acceptance of Terms */}
            <section>
              <h2 className="text-2xl font-bold mb-4">
                2. Acceptance of Terms
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                By creating an account, purchasing tickets, or otherwise using
                our Service, you acknowledge that you have read, understood, and
                agree to be bound by these Terms, as well as our Privacy Policy.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                We reserve the right to modify these Terms at any time. We will
                notify you of any changes by posting the new Terms on this page
                and updating the "Last updated" date. Your continued use of the
                Service after such changes constitutes your acceptance of the
                new Terms.
              </p>
            </section>

            {/* Eligibility */}
            <section>
              <h2 className="text-2xl font-bold mb-4">3. Eligibility</h2>
              <p className="text-muted-foreground leading-relaxed">
                You must be at least 13 years old to use the Service. If you are
                under 18, you must have your parent or legal guardian's
                permission to use the Service. By using the Service, you
                represent and warrant that you meet these eligibility
                requirements.
              </p>
            </section>

            {/* Account Registration */}
            <section>
              <h2 className="text-2xl font-bold mb-4">
                4. Account Registration
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-3">
                To access certain features of the Service, you may be required
                to create an account. When you create an account, you agree to:
              </p>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
                <li>
                  Provide accurate, current, and complete information about
                  yourself
                </li>
                <li>
                  Maintain and promptly update your account information to keep
                  it accurate, current, and complete
                </li>
                <li>
                  Maintain the security of your password and accept all risks of
                  unauthorized access to your account
                </li>
                <li>
                  Immediately notify us if you discover or suspect any security
                  breaches related to the Service or your account
                </li>
              </ul>
              <p className="text-muted-foreground leading-relaxed mt-3">
                You are responsible for all activities that occur under your
                account. We reserve the right to suspend or terminate your
                account if any information provided during registration or
                thereafter proves to be inaccurate, false, or misleading.
              </p>
            </section>

            {/* Ticket Purchases */}
            <section>
              <h2 className="text-2xl font-bold mb-4">5. Ticket Purchases</h2>
              <h3 className="text-xl font-semibold mb-3 mt-6">5.1 Payment</h3>
              <p className="text-muted-foreground leading-relaxed">
                All ticket purchases are processed through our secure payment
                gateway powered by Stripe. By purchasing tickets, you agree to
                pay all fees and applicable taxes. Prices are subject to change
                without notice.
              </p>

              <h3 className="text-xl font-semibold mb-3 mt-6">
                5.2 Ticket Delivery
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Upon successful payment, your digital tickets will be sent to
                your registered email address. Please ensure your email address
                is correct before completing your purchase. You are responsible
                for presenting valid tickets at the theater.
              </p>

              <h3 className="text-xl font-semibold mb-3 mt-6">
                5.3 Refunds and Cancellations
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                All ticket sales are final. Refunds are only provided in the
                following circumstances:
              </p>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4 mt-3">
                <li>Event cancellation by the theater or organizer</li>
                <li>Significant changes to the event date or time</li>
                <li>Technical errors resulting in duplicate charges</li>
              </ul>
              <p className="text-muted-foreground leading-relaxed mt-3">
                Refund requests must be submitted within 24 hours of the
                original purchase and at least 48 hours before the event.
                Approved refunds will be processed within 7-10 business days.
              </p>
            </section>

            {/* User Conduct */}
            <section>
              <h2 className="text-2xl font-bold mb-4">6. User Conduct</h2>
              <p className="text-muted-foreground leading-relaxed mb-3">
                You agree not to:
              </p>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
                <li>
                  Use the Service for any illegal purpose or in violation of any
                  local, state, national, or international law
                </li>
                <li>
                  Violate or encourage others to violate the rights of third
                  parties, including intellectual property rights
                </li>
                <li>
                  Post, upload, or distribute any content that is unlawful,
                  defamatory, libelous, inaccurate, or that a reasonable person
                  could deem to be objectionable, profane, indecent,
                  pornographic, harassing, threatening, hateful, or otherwise
                  inappropriate
                </li>
                <li>
                  Interfere with security-related features of the Service,
                  including by disabling or circumventing features that prevent
                  or limit use or copying of any content
                </li>
                <li>
                  Interfere with the operation of the Service or any user's
                  enjoyment of the Service
                </li>
                <li>
                  Attempt to gain unauthorized access to the Service, user
                  accounts, or computer systems or networks
                </li>
                <li>
                  Use any automated system, including but not limited to
                  "robots," "spiders," or "scrapers," to access the Service
                </li>
                <li>
                  Resell or redistribute tickets without our prior consent
                </li>
              </ul>
            </section>

            {/* Intellectual Property */}
            <section>
              <h2 className="text-2xl font-bold mb-4">
                7. Intellectual Property
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                The Service and its entire contents, features, and functionality
                (including but not limited to all information, software, text,
                displays, images, video, and audio, and the design, selection,
                and arrangement thereof) are owned by BookTix, its licensors, or
                other providers of such material and are protected by copyright,
                trademark, patent, trade secret, and other intellectual property
                or proprietary rights laws.
              </p>
            </section>

            {/* Limitation of Liability */}
            <section>
              <h2 className="text-2xl font-bold mb-4">
                8. Limitation of Liability
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                To the fullest extent permitted by applicable law, in no event
                will BookTix, its affiliates, officers, directors, employees,
                agents, suppliers, or licensors be liable for any indirect,
                incidental, special, consequential, or punitive damages,
                including but not limited to loss of profits, data, use,
                goodwill, or other intangible losses, resulting from:
              </p>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4 mt-3">
                <li>
                  Your access to or use of or inability to access or use the
                  Service
                </li>
                <li>
                  Any conduct or content of any third party on the Service
                </li>
                <li>Any content obtained from the Service</li>
                <li>
                  Unauthorized access, use, or alteration of your transmissions
                  or content
                </li>
              </ul>
            </section>

            {/* Indemnification */}
            <section>
              <h2 className="text-2xl font-bold mb-4">9. Indemnification</h2>
              <p className="text-muted-foreground leading-relaxed">
                You agree to defend, indemnify, and hold harmless BookTix and
                its affiliates, licensors, and service providers, and its and
                their respective officers, directors, employees, contractors,
                agents, licensors, suppliers, successors, and assigns from and
                against any claims, liabilities, damages, judgments, awards,
                losses, costs, expenses, or fees (including reasonable
                attorneys' fees) arising out of or relating to your violation of
                these Terms or your use of the Service.
              </p>
            </section>

            {/* Governing Law */}
            <section>
              <h2 className="text-2xl font-bold mb-4">10. Governing Law</h2>
              <p className="text-muted-foreground leading-relaxed">
                These Terms shall be governed and construed in accordance with
                the laws of the jurisdiction in which BookTix operates, without
                regard to its conflict of law provisions. Any legal action or
                proceeding arising under these Terms will be brought exclusively
                in the courts located in that jurisdiction.
              </p>
            </section>

            {/* Dispute Resolution */}
            <section>
              <h2 className="text-2xl font-bold mb-4">
                11. Dispute Resolution
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                In the event of any dispute arising out of or relating to these
                Terms or the Service, you agree to first contact us at
                legal@booktix.com to attempt to resolve the dispute informally.
                If the dispute cannot be resolved within 30 days, either party
                may pursue formal legal remedies.
              </p>
            </section>

            {/* Termination */}
            <section>
              <h2 className="text-2xl font-bold mb-4">12. Termination</h2>
              <p className="text-muted-foreground leading-relaxed">
                We may terminate or suspend your account and bar access to the
                Service immediately, without prior notice or liability, under
                our sole discretion, for any reason whatsoever and without
                limitation, including but not limited to a breach of the Terms.
                Upon termination, your right to use the Service will immediately
                cease.
              </p>
            </section>

            {/* Contact Information */}
            <section>
              <h2 className="text-2xl font-bold mb-4">
                13. Contact Information
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-3">
                If you have any questions about these Terms, please contact us
                at:
              </p>
              <div className="bg-muted/30 border border-border/50 rounded-lg p-6 space-y-2">
                <p className="font-medium">BookTix Legal Department</p>
                <p className="text-muted-foreground">
                  Email: legal@booktix.com
                </p>
                <p className="text-muted-foreground">
                  Address: 123 Cinema Street, Movie City, MC 12345
                </p>
                <p className="text-muted-foreground">Phone: +1 (234) 567-890</p>
              </div>
            </section>

            {/* Entire Agreement */}
            <section>
              <h2 className="text-2xl font-bold mb-4">14. Entire Agreement</h2>
              <p className="text-muted-foreground leading-relaxed">
                These Terms, together with our Privacy Policy and any other
                legal notices published by us on the Service, constitute the
                entire agreement between you and BookTix concerning the Service.
                If any provision of these Terms is deemed invalid by a court of
                competent jurisdiction, the invalidity of such provision shall
                not affect the validity of the remaining provisions of these
                Terms, which shall remain in full force and effect.
              </p>
            </section>
          </div>
        </div>

        {/* Back to Home Button */}
        <div className="mt-12 text-center">
          <a
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors font-medium shadow-lg"
          >
            <svg
              className="w-4 h-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <polyline points="15 18 9 12 15 6" />
            </svg>
            Back to Home
          </a>
        </div>
      </div>
    </div>
  );
}
