import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ChatbotModal } from "@/features/support/components/chatbot-modal";
import { ReportIssueModal } from "@/features/report/components/report-issue-modal";

interface HelpTopic {
  id: number;
  title: string;
  description: string;
  icon: string;
  link: string;
  category: string;
}

const helpTopics: HelpTopic[] = [
  {
    id: 1,
    title: "Frequently Asked Questions",
    description: "Find quick answers to common questions about BookTix",
    icon: "❓",
    link: "/faq",
    category: "General",
  },
  {
    id: 2,
    title: "Contact Support",
    description: "Get in touch with our support team via email, phone, or chat",
    icon: "📧",
    link: "/contact",
    category: "General",
  },
  {
    id: 3,
    title: "How to Book Tickets",
    description: "Step-by-step guide on booking your movie tickets",
    icon: "🎫",
    link: "/faq",
    category: "Booking",
  },
  {
    id: 4,
    title: "Payment Methods",
    description: "Learn about accepted payment options and security",
    icon: "💳",
    link: "/faq",
    category: "Payment",
  },
  {
    id: 5,
    title: "Account Management",
    description: "Manage your profile, preferences, and settings",
    icon: "👤",
    link: "/faq",
    category: "Account",
  },
  {
    id: 6,
    title: "Cancellation & Refunds",
    description: "Understanding our cancellation and refund policy",
    icon: "💰",
    link: "/faq",
    category: "Policy",
  },
  {
    id: 7,
    title: "Digital Tickets",
    description: "How to receive and use your digital tickets",
    icon: "📱",
    link: "/faq",
    category: "Tickets",
  },
  {
    id: 8,
    title: "Terms of Service",
    description: "Read our terms and conditions",
    icon: "📜",
    link: "/terms",
    category: "Legal",
  },
  {
    id: 9,
    title: "Privacy Policy",
    description: "Learn how we protect your data",
    icon: "🔒",
    link: "/privacy",
    category: "Legal",
  },
  {
    id: 10,
    title: "Cookie Policy",
    description: "Understanding how we use cookies",
    icon: "🍪",
    link: "/cookies",
    category: "Legal",
  },
  {
    id: 11,
    title: "Technical Issues",
    description: "Troubleshoot common technical problems",
    icon: "🔧",
    link: "/faq",
    category: "Technical",
  },
  {
    id: 12,
    title: "Movie Recommendations",
    description: "Get personalized movie suggestions",
    icon: "🎬",
    link: "/assessment",
    category: "Features",
  },
];

const categories = [
  "All",
  "General",
  "Booking",
  "Payment",
  "Account",
  "Policy",
  "Tickets",
  "Legal",
  "Technical",
  "Features",
];

export function HelpCenterPage() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [isChatbotOpen, setIsChatbotOpen] = useState(false);
  const [isChatbotMinimized, setIsChatbotMinimized] = useState(false);
  const [isReportModalOpen, setIsReportModalOpen] = useState(false);

  const filteredTopics = helpTopics.filter((topic) => {
    const matchesSearch =
      topic.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      topic.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory =
      selectedCategory === "All" || topic.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen py-16 bg-gradient-to-br from-background via-background to-muted/10">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-block mb-4 px-4 py-2 rounded-full bg-gradient-to-r from-primary/10 to-primary/5 border border-primary/20">
            <span className="text-sm font-medium">💡 Support</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
            Help Center
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
            Your one-stop destination for all things BookTix. Find answers,
            guides, and support.
          </p>
        </div>

        {/* Search Bar */}
        <div className="max-w-2xl mx-auto mb-12">
          <div className="relative">
            <svg
              className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.35-4.35" />
            </svg>
            <Input
              type="text"
              placeholder="Search for help topics..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-12 pr-4 py-6 text-lg"
            />
          </div>
        </div>

        {/* Category Filter */}
        <div className="mb-8">
          <div className="flex flex-wrap justify-center gap-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  selectedCategory === category
                    ? "bg-primary text-primary-foreground shadow-md scale-105"
                    : "bg-card border border-border/50 hover:border-primary/50 hover:bg-muted/30"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Results Count */}
        {searchQuery && (
          <div className="text-center mb-6">
            <p className="text-sm text-muted-foreground">
              Found {filteredTopics.length}{" "}
              {filteredTopics.length === 1 ? "result" : "results"} for "
              {searchQuery}"
            </p>
          </div>
        )}

        {/* Help Topics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {filteredTopics.map((topic) => (
            <Card
              key={topic.id}
              onClick={() => navigate(topic.link)}
              className="bg-gradient-to-br from-card to-card/95 border-border/50 cursor-pointer hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group"
            >
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="text-4xl flex-shrink-0 group-hover:scale-110 transition-transform">
                    {topic.icon}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-lg mb-2 group-hover:text-primary transition-colors">
                      {topic.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed mb-3">
                      {topic.description}
                    </p>
                    <span className="text-xs px-2 py-1 bg-primary/10 text-primary rounded-full">
                      {topic.category}
                    </span>
                  </div>
                  <svg
                    className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all flex-shrink-0"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <polyline points="9 18 15 12 9 6" />
                  </svg>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* No Results */}
        {filteredTopics.length === 0 && (
          <div className="text-center py-12">
            <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-muted flex items-center justify-center">
              <svg
                className="w-10 h-10 text-muted-foreground"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.35-4.35" />
              </svg>
            </div>
            <h3 className="text-xl font-bold mb-2">No results found</h3>
            <p className="text-muted-foreground mb-4">
              We couldn't find any help topics matching your search.
            </p>
            <Button
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("All");
              }}
              variant="outline"
            >
              Clear filters
            </Button>
          </div>
        )}

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Live Chat */}
          <Card className="bg-gradient-to-br from-primary/10 via-primary/5 to-card border-primary/20 shadow-lg">
            <CardContent className="p-6 text-center">
              <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center">
                <svg
                  className="w-7 h-7 text-primary-foreground"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                </svg>
              </div>
              <h3 className="font-bold mb-2">Chat with Brook AI</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Get instant answers from our AI assistant
              </p>
              <Button onClick={() => setIsChatbotOpen(true)} className="w-full">
                Start Chat
              </Button>
            </CardContent>
          </Card>

          {/* Email Support */}
          <Card className="bg-gradient-to-br from-card to-card/95 border-border/50 shadow-lg">
            <CardContent className="p-6 text-center">
              <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-gradient-to-br from-primary/20 to-primary/10 flex items-center justify-center">
                <svg
                  className="w-7 h-7 text-primary"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
              </div>
              <h3 className="font-bold mb-2">Email Support</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Get help via email within 24 hours
              </p>
              <Button
                onClick={() => navigate("/contact")}
                variant="outline"
                className="w-full"
              >
                Contact Us
              </Button>
            </CardContent>
          </Card>

          {/* Report Issue */}
          <Card className="bg-gradient-to-br from-card to-card/95 border-border/50 shadow-lg">
            <CardContent className="p-6 text-center">
              <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-gradient-to-br from-primary/20 to-primary/10 flex items-center justify-center">
                <svg
                  className="w-7 h-7 text-primary"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <circle cx="12" cy="12" r="10" />
                  <line x1="12" y1="8" x2="12" y2="12" />
                  <line x1="12" y1="16" x2="12.01" y2="16" />
                </svg>
              </div>
              <h3 className="font-bold mb-2">Report an Issue</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Let us know about bugs or problems
              </p>
              <Button
                onClick={() => setIsReportModalOpen(true)}
                variant="outline"
                className="w-full"
              >
                Report
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Popular Articles */}
        <div className="mt-16">
          <h2 className="text-2xl font-bold mb-6 text-center">
            Popular Help Articles
          </h2>
          <div className="space-y-3 max-w-3xl mx-auto">
            {[
              {
                title: "How do I book tickets on BookTix?",
                views: "2.5k views",
              },
              {
                title: "What payment methods are accepted?",
                views: "1.8k views",
              },
              { title: "How do I receive my tickets?", views: "1.6k views" },
              {
                title: "Can I cancel or modify my booking?",
                views: "1.4k views",
              },
              {
                title: "Is my payment information secure?",
                views: "1.2k views",
              },
            ].map((article, index) => (
              <button
                key={index}
                onClick={() => navigate("/faq")}
                className="w-full flex items-center justify-between p-4 bg-card border border-border/50 rounded-lg hover:bg-muted/30 hover:border-primary/50 transition-all group"
              >
                <div className="flex items-center gap-3">
                  <svg
                    className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                    <polyline points="14 2 14 8 20 8" />
                    <line x1="16" y1="13" x2="8" y2="13" />
                    <line x1="16" y1="17" x2="8" y2="17" />
                    <polyline points="10 9 9 9 8 9" />
                  </svg>
                  <span className="text-left font-medium">{article.title}</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-xs text-muted-foreground">
                    {article.views}
                  </span>
                  <svg
                    className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <polyline points="9 18 15 12 9 6" />
                  </svg>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Modals */}
      <ChatbotModal
        isOpen={isChatbotOpen}
        onClose={() => {
          setIsChatbotOpen(false);
          setIsChatbotMinimized(false);
        }}
        isMinimized={isChatbotMinimized}
        onMinimize={() => setIsChatbotMinimized(true)}
        onMaximize={() => setIsChatbotMinimized(false)}
      />
      <ReportIssueModal
        isOpen={isReportModalOpen}
        onClose={() => setIsReportModalOpen(false)}
      />
    </div>
  );
}
