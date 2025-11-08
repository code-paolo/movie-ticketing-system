import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface Feature {
  title: string;
  status: "completed" | "in-progress" | "planned";
}

interface RoadmapMonth {
  month: string;
  year: string;
  features: Feature[];
}

const roadmapData: RoadmapMonth[] = [
  {
    month: "October",
    year: "2025",
    features: [
      { title: "Project Setup & Architecture", status: "completed" },
      { title: "Basic UI Components (ShadCN)", status: "completed" },
      { title: "Landing Page Design", status: "completed" },
      { title: "Movie Catalog & Filters", status: "completed" },
      { title: "Shopping Cart Functionality", status: "completed" },
      { title: "Movie Details Page", status: "completed" },
      { title: "Theme System (Teal & Cinema)", status: "completed" },
      { title: "Roadmap Page", status: "completed" },
    ],
  },
  {
    month: "November",
    year: "2025",
    features: [
      { title: "AI Chatbot (Brook) with Groq", status: "in-progress" },
      { title: "Report Issue System", status: "in-progress" },
      { title: "User Authentication System", status: "in-progress" },
      { title: "Checkout Flow", status: "in-progress" },
    ],
  },
  {
    month: "December",
    year: "2025",
    features: [
      { title: "Stripe Payment Integration", status: "planned" },
      { title: "Email Ticket Delivery", status: "planned" },
      { title: "User Profile & Dashboard", status: "planned" },
      { title: "Order History", status: "planned" },
    ],
  },
  {
    month: "January",
    year: "2026",
    features: [
      { title: "Movie Reviews & Ratings", status: "planned" },
      { title: "Seat Selection Feature", status: "planned" },
      { title: "Theater Locations Map", status: "planned" },
      { title: "Mobile App Optimization", status: "planned" },
    ],
  },
  {
    month: "February",
    year: "2026",
    features: [
      { title: "Advanced Search with AI", status: "planned" },
      { title: "Personalized Recommendations", status: "planned" },
      { title: "Social Sharing Features", status: "planned" },
      { title: "Push Notifications", status: "planned" },
    ],
  },
  {
    month: "March",
    year: "2026",
    features: [
      { title: "Backend API Development", status: "planned" },
      { title: "Database Integration (MongoDB)", status: "planned" },
      { title: "Admin Dashboard", status: "planned" },
      { title: "Analytics & Reporting", status: "planned" },
    ],
  },
];

const getStatusColor = (status: Feature["status"]) => {
  switch (status) {
    case "completed":
      return "bg-green-500/10 text-green-700 border-green-500/20";
    case "in-progress":
      return "bg-blue-500/10 text-blue-700 border-blue-500/20";
    case "planned":
      return "bg-muted text-muted-foreground border-border";
  }
};

const getStatusIcon = (status: Feature["status"]) => {
  switch (status) {
    case "completed":
      return (
        <svg
          className="w-4 h-4"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <polyline points="20 6 9 17 4 12" />
        </svg>
      );
    case "in-progress":
      return (
        <svg
          className="w-4 h-4"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <circle cx="12" cy="12" r="10" />
          <polyline points="12 6 12 12 16 14" />
        </svg>
      );
    case "planned":
      return (
        <svg
          className="w-4 h-4"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <circle cx="12" cy="12" r="10" />
          <line x1="12" y1="8" x2="12" y2="12" />
          <line x1="12" y1="16" x2="12.01" y2="16" />
        </svg>
      );
  }
};

export function RoadmapPage() {
  // Limit to first 3 months
  const visibleMonths = roadmapData.slice(0, 3);
  const hasMoreMonths = roadmapData.length > 3;

  // Split months into boxes of 5 features each
  const splitIntoBoxes = (data: RoadmapMonth[]) => {
    const boxes: RoadmapMonth[] = [];
    data.forEach((month) => {
      const features = month.features;
      const chunks = [];
      for (let i = 0; i < features.length; i += 5) {
        chunks.push(features.slice(i, i + 5));
      }
      chunks.forEach((chunk) => {
        boxes.push({
          month: month.month,
          year: month.year,
          features: chunk,
        });
      });
    });
    return boxes;
  };

  const roadmapBoxes = splitIntoBoxes(visibleMonths);

  // Check if all features in a box are completed
  const isBoxCompleted = (features: Feature[]) => {
    return features.every((f) => f.status === "completed");
  };

  return (
    <div className="min-h-screen py-16 bg-gradient-to-br from-background via-background to-muted/10">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-block mb-4 px-4 py-2 rounded-full bg-gradient-to-r from-primary/10 to-primary/5 border border-primary/20">
            <span className="text-sm font-medium">📍 Development Journey</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
            BookTix Roadmap
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
            Follow our journey as we build the ultimate movie ticketing
            experience. Here's what we've accomplished and what's coming next.
          </p>
        </div>

        {/* Progress Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          <Card className="bg-gradient-to-br from-card to-card/95 border-border/50">
            <CardContent className="p-6 text-center">
              <div className="text-4xl font-bold text-green-600 mb-2">
                {
                  roadmapBoxes
                    .flatMap((m) => m.features)
                    .filter((f) => f.status === "completed").length
                }
              </div>
              <div className="text-sm text-muted-foreground">
                Features Completed
              </div>
            </CardContent>
          </Card>
          <Card className="bg-gradient-to-br from-card to-card/95 border-border/50">
            <CardContent className="p-6 text-center">
              <div className="text-4xl font-bold text-blue-600 mb-2">
                {
                  roadmapBoxes
                    .flatMap((m) => m.features)
                    .filter((f) => f.status === "in-progress").length
                }
              </div>
              <div className="text-sm text-muted-foreground">In Progress</div>
            </CardContent>
          </Card>
          <Card className="bg-gradient-to-br from-card to-card/95 border-border/50">
            <CardContent className="p-6 text-center">
              <div className="text-4xl font-bold text-primary mb-2">
                {
                  roadmapBoxes
                    .flatMap((m) => m.features)
                    .filter((f) => f.status === "planned").length
                }
              </div>
              <div className="text-sm text-muted-foreground">
                Planned Features
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Timeline */}
        <div className="relative max-w-5xl mx-auto">
          {/* Vertical line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-primary/50 to-transparent" />

          {roadmapBoxes.map((month, index) => {
            const boxCompleted = isBoxCompleted(month.features);
            return (
              <div
                key={`${month.month}-${month.year}-${index}`}
                className="relative mb-16"
              >
                {/* Timeline dot */}
                <div className="absolute left-8 md:left-1/2 w-4 h-4 bg-primary rounded-full border-4 border-background transform -translate-x-2 md:-translate-x-2 z-10" />

                {/* Content */}
                <div
                  className={`ml-20 md:ml-0 ${
                    index % 2 === 0 ? "md:mr-[52%]" : "md:ml-[52%]"
                  }`}
                >
                  <Card
                    className={`border-border/50 shadow-lg hover:shadow-xl transition-shadow ${
                      boxCompleted
                        ? "bg-gradient-to-br from-primary/20 via-secondary/15 to-accent/10 border-primary/30"
                        : "bg-gradient-to-br from-card to-card/95"
                    }`}
                  >
                    <CardContent className="p-6">
                      <div className="flex items-center gap-3 mb-4">
                        <h2 className="text-2xl font-bold">
                          {month.month} {month.year}
                        </h2>
                        <Badge
                          variant="outline"
                          className={`${
                            boxCompleted
                              ? "bg-green-500/20 text-green-700 border-green-500/30"
                              : "bg-primary/10 text-primary border-primary/20"
                          }`}
                        >
                          {month.features.length} features
                        </Badge>
                      </div>

                      <div className="space-y-3">
                        {month.features.map((feature, featureIndex) => (
                          <div
                            key={featureIndex}
                            className="flex items-start gap-3 p-3 rounded-lg border border-border/50 hover:bg-muted/30 transition-colors bg-background/50"
                          >
                            <div className="flex-shrink-0 mt-0.5">
                              {getStatusIcon(feature.status)}
                            </div>
                            <div className="flex-1">
                              <p className="text-sm font-medium">
                                {feature.title}
                              </p>
                            </div>
                            <Badge
                              variant="outline"
                              className={`text-xs ${getStatusColor(
                                feature.status
                              )}`}
                            >
                              {feature.status === "completed" && "Completed"}
                              {feature.status === "in-progress" &&
                                "In Progress"}
                              {feature.status === "planned" && "Planned"}
                            </Badge>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            );
          })}

          {/* Coming Soon Box */}
          {hasMoreMonths && (
            <div className="relative mb-16">
              {/* Timeline dot */}
              <div className="absolute left-8 md:left-1/2 w-4 h-4 bg-muted-foreground/50 rounded-full border-4 border-background transform -translate-x-2 md:-translate-x-2 z-10" />

              {/* Content */}
              <div
                className={`ml-20 md:ml-0 ${
                  roadmapBoxes.length % 2 === 0 ? "md:mr-[52%]" : "md:ml-[52%]"
                }`}
              >
                <Card className="bg-gradient-to-br from-muted/30 to-muted/10 border-border/50 border-dashed shadow-lg">
                  <CardContent className="p-12 text-center">
                    <div className="flex flex-col items-center gap-4">
                      <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary/20 to-primary/10 flex items-center justify-center">
                        <svg
                          className="w-8 h-8 text-primary"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                        >
                          <circle cx="12" cy="12" r="10" />
                          <polyline points="12 6 12 12 16 14" />
                        </svg>
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold mb-2">Coming Soon</h3>
                        <p className="text-muted-foreground max-w-sm mx-auto">
                          Stay tuned for more exciting features and updates!
                          We're constantly working to bring you the best movie
                          ticketing experience.
                        </p>
                      </div>
                      <Badge
                        variant="outline"
                        className="bg-primary/10 text-primary border-primary/20"
                      >
                        {roadmapData.length - 3} more months planned
                      </Badge>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
