import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { faqData, faqCategories, getFAQsByCategory } from "@/data/faq-data";

export function FAQPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);

  const filteredFAQs = getFAQsByCategory(selectedCategory);

  const toggleFAQ = (id: number) => {
    setOpenFAQ(openFAQ === id ? null : id);
  };

  return (
    <div className="min-h-screen py-16 bg-gradient-to-br from-background via-background to-muted/10">
      <div className="container mx-auto px-4 max-w-5xl">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-block mb-4 px-4 py-2 rounded-full bg-gradient-to-r from-primary/10 to-primary/5 border border-primary/20">
            <span className="text-sm font-medium">❓ Help Center</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
            Frequently Asked Questions
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
            Find answers to common questions about BookTix. Can't find what
            you're looking for? Chat with our support team!
          </p>
        </div>

        {/* Category Filter */}
        <div className="mb-8">
          <div className="flex flex-wrap justify-center gap-3">
            {faqCategories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all ${
                  selectedCategory === category
                    ? "bg-primary text-primary-foreground shadow-lg scale-105"
                    : "bg-card border border-border/50 hover:border-primary/50 hover:bg-muted/30"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* FAQ Count */}
        <div className="text-center mb-6">
          <p className="text-sm text-muted-foreground">
            Showing {filteredFAQs.length}{" "}
            {filteredFAQs.length === 1 ? "question" : "questions"}
          </p>
        </div>

        {/* FAQ List */}
        <div className="space-y-4">
          {filteredFAQs.map((faq) => (
            <Card
              key={faq.id}
              className={`bg-gradient-to-br from-card to-card/95 border-border/50 cursor-pointer transition-all hover:shadow-lg ${
                openFAQ === faq.id ? "ring-2 ring-primary/20" : ""
              }`}
              onClick={() => toggleFAQ(faq.id)}
            >
              <CardContent className="p-6">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-start gap-3 mb-2">
                      <div
                        className={`mt-1 p-2 rounded-lg transition-colors ${
                          openFAQ === faq.id
                            ? "bg-primary text-primary-foreground"
                            : "bg-muted"
                        }`}
                      >
                        <svg
                          className="w-4 h-4"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                        >
                          <circle cx="12" cy="12" r="10" />
                          <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
                          <line x1="12" y1="17" x2="12.01" y2="17" />
                        </svg>
                      </div>
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold mb-1">
                          {faq.question}
                        </h3>
                        <span className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded-full">
                          {faq.category}
                        </span>
                      </div>
                    </div>

                    {/* Answer - Collapsible */}
                    <div
                      className={`overflow-hidden transition-all duration-300 ${
                        openFAQ === faq.id
                          ? "max-h-96 opacity-100 mt-4"
                          : "max-h-0 opacity-0"
                      }`}
                    >
                      <div className="pl-14 pr-8">
                        <p className="text-muted-foreground leading-relaxed border-l-2 border-primary/30 pl-4">
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Toggle Icon */}
                  <button
                    className={`mt-1 p-2 rounded-full bg-muted hover:bg-muted/80 transition-all ${
                      openFAQ === faq.id ? "rotate-180" : ""
                    }`}
                  >
                    <svg
                      className="w-5 h-5"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                  </button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Still Need Help Section */}
        <div className="mt-16">
          <Card className="bg-gradient-to-br from-primary/10 via-primary/5 to-card border-primary/20 shadow-lg">
            <CardContent className="p-8 text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center">
                <svg
                  className="w-8 h-8 text-primary-foreground"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                </svg>
              </div>
              <h2 className="text-2xl font-bold mb-2">Still need help?</h2>
              <p className="text-muted-foreground mb-6 max-w-md mx-auto">
                Can't find the answer you're looking for? Our support team is
                here to help you with any questions.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  onClick={() => {
                    // This will trigger the support widget
                    const supportButton = document.querySelector(
                      '[aria-label="Support"]'
                    ) as HTMLButtonElement;
                    if (supportButton) supportButton.click();
                  }}
                  className="px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors font-medium shadow-lg"
                >
                  Chat with Support
                </button>
                <a
                  href="mailto:support@booktix.com"
                  className="px-6 py-3 bg-card border border-border/50 rounded-lg hover:bg-muted/30 transition-colors font-medium"
                >
                  Email Us
                </a>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
