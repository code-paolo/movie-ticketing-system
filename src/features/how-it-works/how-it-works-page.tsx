import { useNavigate } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { getPopularFAQs } from "@/data/faq-data";
import type { ReactElement } from "react";

interface Step {
  number: number;
  title: string;
  description: string;
  icon: ReactElement;
  color: string;
}

const steps: Step[] = [
  {
    number: 1,
    title: "Browse Movies",
    description:
      "Explore our collection of latest movies. Use filters to find by genre, rating, or release date. Not sure what to watch? Try our personalized quiz!",
    color: "from-blue-500/20 to-blue-600/10",
    icon: (
      <svg
        className="w-8 h-8"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <circle cx="11" cy="11" r="8" />
        <path d="m21 21-4.35-4.35" />
      </svg>
    ),
  },
  {
    number: 2,
    title: "Select Your Movie",
    description:
      "Click on any movie to view details including synopsis, rating, duration, and price. Find the perfect showtime that fits your schedule.",
    color: "from-purple-500/20 to-purple-600/10",
    icon: (
      <svg
        className="w-8 h-8"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <rect x="2" y="7" width="20" height="15" rx="2" ry="2" />
        <polyline points="17 2 12 7 7 2" />
      </svg>
    ),
  },
  {
    number: 3,
    title: "Add to Cart",
    description:
      "Choose the number of tickets you need and add them to your cart. You can add multiple movies or showtimes in one booking.",
    color: "from-green-500/20 to-green-600/10",
    icon: (
      <svg
        className="w-8 h-8"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <circle cx="9" cy="21" r="1" />
        <circle cx="20" cy="21" r="1" />
        <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
      </svg>
    ),
  },
  {
    number: 4,
    title: "Secure Checkout",
    description:
      "Review your order and proceed to checkout. Enter your details and pay securely using any major credit/debit card via Stripe.",
    color: "from-amber-500/20 to-amber-600/10",
    icon: (
      <svg
        className="w-8 h-8"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <rect x="1" y="4" width="22" height="16" rx="2" ry="2" />
        <line x1="1" y1="10" x2="23" y2="10" />
      </svg>
    ),
  },
  {
    number: 5,
    title: "Get Your Tickets",
    description:
      "Receive your digital tickets instantly via email. Show the QR code on your phone at the theater entrance. No printing needed!",
    color: "from-teal-500/20 to-teal-600/10",
    icon: (
      <svg
        className="w-8 h-8"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
        <polyline points="22,6 12,13 2,6" />
      </svg>
    ),
  },
];

export function HowItWorksPage() {
  const navigate = useNavigate();
  const popularFAQs = getPopularFAQs(3);

  return (
    <div className="min-h-screen py-16 bg-gradient-to-br from-background via-background to-muted/10 relative overflow-hidden">
      {/* Grid Background Pattern */}
      <div
        className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05]"
        style={{
          backgroundImage: `
            linear-gradient(to right, currentColor 1px, transparent 1px),
            linear-gradient(to bottom, currentColor 1px, transparent 1px)
          `,
          backgroundSize: "40px 40px",
        }}
      />

      {/* Decorative Background Numbers */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 text-[150px] font-bold text-primary/5 dark:text-primary/10 select-none">
          01
        </div>
        <div className="absolute top-96 right-10 text-[150px] font-bold text-primary/5 dark:text-primary/10 select-none">
          02
        </div>
        <div className="absolute top-[800px] left-20 text-[150px] font-bold text-primary/5 dark:text-primary/10 select-none">
          03
        </div>
        <div className="absolute top-[1100px] right-5 text-[150px] font-bold text-primary/5 dark:text-primary/10 select-none">
          04
        </div>
        <div className="absolute top-[1400px] left-10 text-[150px] font-bold text-primary/5 dark:text-primary/10 select-none">
          05
        </div>

        {/* Additional decorative grid lines */}
        <div className="absolute top-40 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/10 to-transparent"></div>
        <div className="absolute top-[600px] left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/10 to-transparent"></div>
        <div className="absolute top-[1000px] left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/10 to-transparent"></div>
      </div>

      <div className="container mx-auto px-4 max-w-5xl relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-block mb-4 px-4 py-2 rounded-full bg-gradient-to-r from-primary/10 to-primary/5 border border-primary/20">
            <span className="text-sm font-medium">📚 Guide</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
            How It Works
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
            Booking your movie tickets is simple and takes just a few minutes.
            Here's how to get started.
          </p>
        </div>

        {/* Steps Timeline */}
        <div className="relative">
          {/* Vertical Line - Desktop */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-primary/50 to-primary/20 transform -translate-x-1/2" />

          {/* Steps */}
          <div className="space-y-12">
            {steps.map((step, index) => (
              <div
                key={step.number}
                className={`relative flex flex-col md:flex-row items-center gap-8 ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Content Card */}
                <div className="flex-1 w-full">
                  <Card
                    className={`bg-gradient-to-br ${step.color} border-border/50 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1`}
                  >
                    <CardContent className="p-8">
                      <div className="flex items-start gap-4">
                        <div className="flex-shrink-0 w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-primary/80 text-primary-foreground flex items-center justify-center shadow-lg">
                          {step.icon}
                        </div>
                        <div className="flex-1">
                          <h3 className="text-2xl font-bold mb-3">
                            {step.title}
                          </h3>
                          <p className="text-muted-foreground leading-relaxed">
                            {step.description}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Step Number Circle */}
                <div className="relative flex-shrink-0 w-16 h-16 rounded-full bg-gradient-to-br from-primary to-primary/80 text-primary-foreground flex items-center justify-center font-bold text-2xl shadow-xl border-4 border-background z-10">
                  {step.number}
                </div>

                {/* Spacer for alignment */}
                <div className="hidden md:block flex-1 w-full" />
              </div>
            ))}
          </div>
        </div>

        {/* Quick Tips Section */}
        <div className="mt-20">
          <h2 className="text-3xl font-bold text-center mb-8">Quick Tips</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="bg-gradient-to-br from-card to-card/95 border-border/50 shadow-md">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                  <svg
                    className="w-6 h-6 text-primary"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 16 14" />
                  </svg>
                </div>
                <h4 className="font-semibold mb-2">Book Early</h4>
                <p className="text-sm text-muted-foreground">
                  Popular movies sell out fast. Book your tickets in advance to
                  secure your spot.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-card to-card/95 border-border/50 shadow-md">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                  <svg
                    className="w-6 h-6 text-primary"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                    <circle cx="12" cy="7" r="4" />
                  </svg>
                </div>
                <h4 className="font-semibold mb-2">Create an Account</h4>
                <p className="text-sm text-muted-foreground">
                  Save your preferences, track bookings, and get personalized
                  recommendations.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-card to-card/95 border-border/50 shadow-md">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                  <svg
                    className="w-6 h-6 text-primary"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  </svg>
                </div>
                <h4 className="font-semibold mb-2">Secure Payments</h4>
                <p className="text-sm text-muted-foreground">
                  All transactions are encrypted and processed through Stripe
                  for your safety.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="mt-20">
          <h2 className="text-3xl font-bold text-center mb-8">
            Common Questions
          </h2>
          <div className="space-y-4 max-w-3xl mx-auto">
            {popularFAQs.map((faq) => (
              <Card
                key={faq.id}
                className="bg-gradient-to-br from-card to-card/95 border-border/50"
              >
                <CardContent className="p-6">
                  <h4 className="font-semibold mb-2 flex items-center gap-2">
                    <svg
                      className="w-5 h-5 text-primary"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <circle cx="12" cy="12" r="10" />
                      <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
                      <line x1="12" y1="17" x2="12.01" y2="17" />
                    </svg>
                    {faq.question}
                  </h4>
                  <p className="text-sm text-muted-foreground">{faq.answer}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-20">
          <Card className="bg-gradient-to-br from-primary/10 via-primary/5 to-card border-primary/20 shadow-xl">
            <CardContent className="p-12 text-center">
              <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
              <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
                Browse our latest movies and book your tickets in just a few
                clicks. Your next cinematic experience awaits!
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  onClick={() => navigate("/movies")}
                  size="lg"
                  className="shadow-lg hover:shadow-xl transition-all"
                >
                  <svg
                    className="w-5 h-5 mr-2"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <rect x="2" y="7" width="20" height="15" rx="2" ry="2" />
                    <polyline points="17 2 12 7 7 2" />
                  </svg>
                  Browse Movies
                </Button>
                <Button
                  onClick={() => navigate("/faq")}
                  variant="outline"
                  size="lg"
                >
                  <svg
                    className="w-5 h-5 mr-2"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <circle cx="12" cy="12" r="10" />
                    <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
                    <line x1="12" y1="17" x2="12.01" y2="17" />
                  </svg>
                  View All FAQs
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
