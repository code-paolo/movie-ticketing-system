export function CookiePolicyPage() {
  const lastUpdated = "October 26, 2025";

  return (
    <div className="min-h-screen py-16 bg-gradient-to-br from-background via-background to-muted/10">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-block mb-4 px-4 py-2 rounded-full bg-gradient-to-r from-primary/10 to-primary/5 border border-primary/20">
            <span className="text-sm font-medium">🍪 Privacy</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
            Cookie Policy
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
                This Cookie Policy explains how BookTix ("we", "us", or "our")
                uses cookies and similar tracking technologies when you visit
                our website and use our services. This policy should be read
                alongside our Privacy Policy and Terms of Service.
              </p>
            </section>

            {/* What Are Cookies */}
            <section>
              <h2 className="text-2xl font-bold mb-4">2. What Are Cookies?</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Cookies are small text files that are placed on your device
                (computer, smartphone, or tablet) when you visit a website. They
                are widely used to make websites work more efficiently and
                provide information to website owners.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Cookies can be "persistent" or "session" cookies. Persistent
                cookies remain on your device when you go offline, while session
                cookies are deleted as soon as you close your web browser.
              </p>
            </section>

            {/* How We Use Cookies */}
            <section>
              <h2 className="text-2xl font-bold mb-4">3. How We Use Cookies</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                We use cookies for the following purposes:
              </p>
              <div className="space-y-4">
                <div className="bg-muted/30 rounded-lg p-4">
                  <h3 className="font-semibold mb-2">
                    Essential Cookies (Strictly Necessary)
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    These cookies are essential for the website to function
                    properly. They enable core functionality such as security,
                    network management, and accessibility. You may disable these
                    by changing your browser settings, but this may affect how
                    the website functions.
                  </p>
                  <ul className="text-sm text-muted-foreground mt-2 space-y-1 list-disc list-inside">
                    <li>User authentication and session management</li>
                    <li>Security and fraud prevention</li>
                    <li>Shopping cart functionality</li>
                    <li>Load balancing</li>
                  </ul>
                </div>

                <div className="bg-muted/30 rounded-lg p-4">
                  <h3 className="font-semibold mb-2">
                    Analytical/Performance Cookies
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    These cookies help us understand how visitors interact with
                    our website by collecting and reporting information
                    anonymously. This helps us improve the website's performance
                    and user experience.
                  </p>
                  <ul className="text-sm text-muted-foreground mt-2 space-y-1 list-disc list-inside">
                    <li>Google Analytics for website traffic analysis</li>
                    <li>Page response times and error tracking</li>
                    <li>User journey and behavior patterns</li>
                    <li>Popular pages and content effectiveness</li>
                  </ul>
                </div>

                <div className="bg-muted/30 rounded-lg p-4">
                  <h3 className="font-semibold mb-2">Functionality Cookies</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    These cookies enable the website to provide enhanced
                    functionality and personalization. They may be set by us or
                    by third-party providers whose services we have added to our
                    pages.
                  </p>
                  <ul className="text-sm text-muted-foreground mt-2 space-y-1 list-disc list-inside">
                    <li>Language preferences</li>
                    <li>Theme selection (Teal or Cinema)</li>
                    <li>Remembering your login details</li>
                    <li>Saved movie preferences and favorites</li>
                  </ul>
                </div>

                <div className="bg-muted/30 rounded-lg p-4">
                  <h3 className="font-semibold mb-2">
                    Targeting/Advertising Cookies
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    These cookies are used to deliver advertisements more
                    relevant to you and your interests. They are also used to
                    limit the number of times you see an advertisement and help
                    measure the effectiveness of advertising campaigns.
                  </p>
                  <ul className="text-sm text-muted-foreground mt-2 space-y-1 list-disc list-inside">
                    <li>Personalized movie recommendations</li>
                    <li>Targeted promotional offers</li>
                    <li>Social media advertising</li>
                    <li>Remarketing campaigns</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Third-Party Cookies */}
            <section>
              <h2 className="text-2xl font-bold mb-4">
                4. Third-Party Cookies
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                In addition to our own cookies, we may also use various
                third-party cookies to report usage statistics of the Service
                and deliver advertisements on and through the Service.
              </p>
              <div className="space-y-3">
                <div className="border-l-2 border-primary/30 pl-4">
                  <h4 className="font-semibold">Google Analytics</h4>
                  <p className="text-sm text-muted-foreground">
                    We use Google Analytics to analyze the use of our website.
                    Google Analytics gathers information about website use by
                    means of cookies.
                  </p>
                </div>
                <div className="border-l-2 border-primary/30 pl-4">
                  <h4 className="font-semibold">Stripe</h4>
                  <p className="text-sm text-muted-foreground">
                    We use Stripe for payment processing. Stripe may set cookies
                    to prevent fraud and ensure secure transactions.
                  </p>
                </div>
                <div className="border-l-2 border-primary/30 pl-4">
                  <h4 className="font-semibold">Social Media Plugins</h4>
                  <p className="text-sm text-muted-foreground">
                    Our website includes social media features. These features
                    may collect your IP address and set cookies to enable the
                    feature to function properly.
                  </p>
                </div>
              </div>
            </section>

            {/* Cookies We Use */}
            <section>
              <h2 className="text-2xl font-bold mb-4">
                5. Specific Cookies We Use
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-muted">
                    <tr>
                      <th className="px-4 py-3 text-left font-semibold">
                        Cookie Name
                      </th>
                      <th className="px-4 py-3 text-left font-semibold">
                        Purpose
                      </th>
                      <th className="px-4 py-3 text-left font-semibold">
                        Duration
                      </th>
                      <th className="px-4 py-3 text-left font-semibold">
                        Type
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    <tr>
                      <td className="px-4 py-3 font-mono text-xs">
                        booktix-session
                      </td>
                      <td className="px-4 py-3 text-muted-foreground">
                        Maintains user session
                      </td>
                      <td className="px-4 py-3 text-muted-foreground">
                        Session
                      </td>
                      <td className="px-4 py-3">
                        <span className="px-2 py-1 bg-primary/10 text-primary rounded text-xs">
                          Essential
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 font-mono text-xs">
                        booktix-theme
                      </td>
                      <td className="px-4 py-3 text-muted-foreground">
                        Stores theme preference
                      </td>
                      <td className="px-4 py-3 text-muted-foreground">
                        1 year
                      </td>
                      <td className="px-4 py-3">
                        <span className="px-2 py-1 bg-blue-500/10 text-blue-600 rounded text-xs">
                          Functional
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 font-mono text-xs">
                        booktix-cart
                      </td>
                      <td className="px-4 py-3 text-muted-foreground">
                        Stores cart contents
                      </td>
                      <td className="px-4 py-3 text-muted-foreground">
                        7 days
                      </td>
                      <td className="px-4 py-3">
                        <span className="px-2 py-1 bg-primary/10 text-primary rounded text-xs">
                          Essential
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 font-mono text-xs">_ga</td>
                      <td className="px-4 py-3 text-muted-foreground">
                        Google Analytics tracking
                      </td>
                      <td className="px-4 py-3 text-muted-foreground">
                        2 years
                      </td>
                      <td className="px-4 py-3">
                        <span className="px-2 py-1 bg-green-500/10 text-green-600 rounded text-xs">
                          Analytics
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 font-mono text-xs">_gid</td>
                      <td className="px-4 py-3 text-muted-foreground">
                        Google Analytics tracking
                      </td>
                      <td className="px-4 py-3 text-muted-foreground">
                        24 hours
                      </td>
                      <td className="px-4 py-3">
                        <span className="px-2 py-1 bg-green-500/10 text-green-600 rounded text-xs">
                          Analytics
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 font-mono text-xs">
                        booktix-prefs
                      </td>
                      <td className="px-4 py-3 text-muted-foreground">
                        User preferences
                      </td>
                      <td className="px-4 py-3 text-muted-foreground">
                        6 months
                      </td>
                      <td className="px-4 py-3">
                        <span className="px-2 py-1 bg-blue-500/10 text-blue-600 rounded text-xs">
                          Functional
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            {/* Managing Cookies */}
            <section>
              <h2 className="text-2xl font-bold mb-4">
                6. How to Manage Cookies
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Most web browsers allow you to control cookies through their
                settings preferences. However, if you limit the ability of
                websites to set cookies, you may worsen your overall user
                experience, as it will no longer be personalized to you.
              </p>
              <div className="bg-primary/5 border border-primary/20 rounded-lg p-4">
                <h3 className="font-semibold mb-3 flex items-center gap-2">
                  <svg
                    className="w-5 h-5 text-primary"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <circle cx="12" cy="12" r="10" />
                    <line x1="12" y1="16" x2="12" y2="12" />
                    <line x1="12" y1="8" x2="12.01" y2="8" />
                  </svg>
                  Browser-Specific Instructions:
                </h3>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li className="flex items-start gap-2">
                    <span className="font-semibold min-w-24">Chrome:</span>
                    <span>
                      Settings → Privacy and security → Cookies and other site
                      data
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="font-semibold min-w-24">Firefox:</span>
                    <span>
                      Options → Privacy & Security → Cookies and Site Data
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="font-semibold min-w-24">Safari:</span>
                    <span>Preferences → Privacy → Manage Website Data</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="font-semibold min-w-24">Edge:</span>
                    <span>
                      Settings → Cookies and site permissions → Cookies and site
                      data
                    </span>
                  </li>
                </ul>
              </div>
            </section>

            {/* Do Not Track */}
            <section>
              <h2 className="text-2xl font-bold mb-4">7. Do Not Track</h2>
              <p className="text-muted-foreground leading-relaxed">
                Some browsers have a "Do Not Track" feature that lets you tell
                websites that you do not want to have your online activities
                tracked. At this time, we do not respond to browser "Do Not
                Track" signals.
              </p>
            </section>

            {/* Your Consent */}
            <section>
              <h2 className="text-2xl font-bold mb-4">8. Your Consent</h2>
              <p className="text-muted-foreground leading-relaxed">
                By using our website, you consent to the use of cookies in
                accordance with this Cookie Policy. When you first visit our
                website, we will ask you to accept our use of cookies. You can
                change your cookie preferences at any time through your browser
                settings.
              </p>
            </section>

            {/* Updates to Policy */}
            <section>
              <h2 className="text-2xl font-bold mb-4">
                9. Changes to This Policy
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                We may update this Cookie Policy from time to time to reflect
                changes in our practices or for other operational, legal, or
                regulatory reasons. We will notify you of any material changes
                by posting the new Cookie Policy on this page and updating the
                "Last updated" date.
              </p>
            </section>

            {/* Contact */}
            <section>
              <h2 className="text-2xl font-bold mb-4">10. Contact Us</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                If you have any questions about our use of cookies or this
                Cookie Policy, please contact us:
              </p>
              <div className="bg-muted/30 rounded-lg p-4 space-y-2 text-sm">
                <p className="flex items-center gap-2">
                  <svg
                    className="w-4 h-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                  </svg>
                  <strong>Email:</strong>{" "}
                  <a
                    href="mailto:privacy@booktix.com"
                    className="text-primary hover:underline"
                  >
                    privacy@booktix.com
                  </a>
                </p>
                <p className="flex items-center gap-2">
                  <svg
                    className="w-4 h-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                  <strong>Address:</strong> 123 Cinema Street, Movie City, MC
                  12345
                </p>
              </div>
            </section>
          </div>
        </div>

        {/* Additional Info */}
        <div className="mt-8 p-6 bg-primary/5 border border-primary/20 rounded-lg">
          <p className="text-sm text-muted-foreground text-center">
            For more information about how we handle your data, please read our{" "}
            <a
              href="/terms"
              className="text-primary hover:underline font-medium"
            >
              Terms of Service
            </a>{" "}
            and{" "}
            <a href="#" className="text-primary hover:underline font-medium">
              Privacy Policy
            </a>
            .
          </p>
        </div>
      </div>
    </div>
  );
}




