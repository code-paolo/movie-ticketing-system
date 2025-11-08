import { useEffect } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Aos from "aos";
import "aos/dist/aos.css";

export function AboutPage() {
  useEffect(() => {
    Aos.init({
      duration: 800,
      once: true,
      easing: "ease-out-cubic",
    });
  }, []);

  return (
    <div className="min-h-screen overflow-hidden">
      {/* Hero Section with Split Design */}
      <section className="relative min-h-[60vh] flex items-center overflow-hidden">
        {/* Left Side - Dark gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-background via-primary/5 to-muted/20" />
        <div className="absolute left-0 top-0 w-1/2 h-full bg-gradient-to-br from-primary/10 via-primary/5 to-transparent" />

        {/* Animated circles */}
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-gradient-to-br from-primary/20 to-transparent rounded-full blur-3xl animate-pulse" />
        <div
          className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gradient-to-tl from-muted/30 to-transparent rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: "1s" }}
        />

        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div data-aos="fade-right">
              <div className="inline-block mb-6 px-6 py-3 rounded-full bg-gradient-to-r from-primary/20 via-primary/10 to-transparent border border-primary/30">
                <span className="text-sm font-bold tracking-wide">
                  EST. 2024
                </span>
              </div>
              <h1 className="text-6xl md:text-8xl font-black mb-6">
                <span className="bg-gradient-to-r from-foreground via-foreground to-primary bg-clip-text text-transparent">
                  Book
                </span>
                <span className="bg-gradient-to-r from-primary via-primary/80 to-foreground bg-clip-text text-transparent">
                  Tix
                </span>
              </h1>
              <p className="text-2xl text-muted-foreground mb-8 leading-relaxed">
                Redefining cinema ticketing, one seat at a time.
              </p>
            </div>

            <div data-aos="fade-left" className="relative">
              <div className="relative p-12 rounded-3xl bg-gradient-to-br from-card via-muted/10 to-card border-2 border-border/50 shadow-2xl backdrop-blur-sm">
                <div className="absolute -top-6 -right-6 w-32 h-32 bg-gradient-to-br from-primary to-primary/60 rounded-2xl rotate-12 opacity-20" />
                <div className="absolute -bottom-6 -left-6 w-40 h-40 bg-gradient-to-tl from-muted to-muted/40 rounded-3xl -rotate-6 opacity-20" />

                <div className="relative space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center flex-shrink-0">
                      <span className="text-2xl">🎯</span>
                    </div>
                    <div>
                      <h3 className="font-bold text-lg mb-1">Our Vision</h3>
                      <p className="text-muted-foreground text-sm">
                        Making movie booking effortless and enjoyable
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center flex-shrink-0">
                      <span className="text-2xl">💡</span>
                    </div>
                    <div>
                      <h3 className="font-bold text-lg mb-1">Our Innovation</h3>
                      <p className="text-muted-foreground text-sm">
                        Cutting-edge tech meets user-first design
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center flex-shrink-0">
                      <span className="text-2xl">🚀</span>
                    </div>
                    <div>
                      <h3 className="font-bold text-lg mb-1">Our Mission</h3>
                      <p className="text-muted-foreground text-sm">
                        Connecting audiences with cinema experiences
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-24 bg-gradient-to-b from-muted/10 via-background to-muted/5 relative">
        <div className="container mx-auto px-4">
          <div data-aos="fade-up" className="text-center mb-20">
            <h2 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-foreground to-foreground/60 bg-clip-text text-transparent">
              Our Journey
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              From a simple idea to revolutionizing movie ticketing
            </p>
          </div>

          <div className="max-w-5xl mx-auto relative">
            {/* Timeline line */}
            <div className="absolute left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-primary via-primary/50 to-transparent hidden md:block" />

            {/* Timeline items */}
            <div className="space-y-16">
              {/* Item 1 */}
              <div data-aos="fade-right" className="relative">
                <div className="md:flex md:items-center">
                  <div className="md:w-1/2 md:pr-12 mb-8 md:mb-0">
                    <div className="p-8 rounded-2xl bg-gradient-to-br from-card to-muted/20 border-2 border-primary/20 shadow-xl md:ml-auto">
                      <div className="inline-block px-4 py-1 rounded-full bg-primary/10 text-primary text-sm font-bold mb-4">
                        The Beginning
                      </div>
                      <h3 className="text-2xl font-bold mb-3">The Problem</h3>
                      <p className="text-muted-foreground">
                        We noticed people struggling with outdated ticketing
                        systems—long queues, confusing interfaces, and no mobile
                        optimization. There had to be a better way.
                      </p>
                    </div>
                  </div>
                  <div className="hidden md:block md:w-1/2" />
                </div>
                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-primary border-4 border-background hidden md:block" />
              </div>

              {/* Item 2 */}
              <div data-aos="fade-left" className="relative">
                <div className="md:flex md:items-center md:flex-row-reverse">
                  <div className="md:w-1/2 md:pl-12 mb-8 md:mb-0">
                    <div className="p-8 rounded-2xl bg-gradient-to-bl from-card to-muted/20 border-2 border-primary/20 shadow-xl md:mr-auto">
                      <div className="inline-block px-4 py-1 rounded-full bg-primary/10 text-primary text-sm font-bold mb-4">
                        Development
                      </div>
                      <h3 className="text-2xl font-bold mb-3">
                        Building Solutions
                      </h3>
                      <p className="text-muted-foreground">
                        We assembled a team passionate about cinema and
                        technology. Months of development focused on speed,
                        security, and user experience above all else.
                      </p>
                    </div>
                  </div>
                  <div className="hidden md:block md:w-1/2" />
                </div>
                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-primary border-4 border-background hidden md:block" />
              </div>

              {/* Item 3 */}
              <div data-aos="fade-right" className="relative">
                <div className="md:flex md:items-center">
                  <div className="md:w-1/2 md:pr-12 mb-8 md:mb-0">
                    <div className="p-8 rounded-2xl bg-gradient-to-br from-card to-muted/20 border-2 border-primary/20 shadow-xl md:ml-auto">
                      <div className="inline-block px-4 py-1 rounded-full bg-primary/10 text-primary text-sm font-bold mb-4">
                        Launch
                      </div>
                      <h3 className="text-2xl font-bold mb-3">Going Live</h3>
                      <p className="text-muted-foreground">
                        BookTix launched with a bang! Early adopters loved the
                        simplicity and speed. We quickly became the go-to
                        platform for movie enthusiasts.
                      </p>
                    </div>
                  </div>
                  <div className="hidden md:block md:w-1/2" />
                </div>
                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-primary border-4 border-background hidden md:block" />
              </div>

              {/* Item 4 */}
              <div data-aos="fade-left" className="relative">
                <div className="md:flex md:items-center md:flex-row-reverse">
                  <div className="md:w-1/2 md:pl-12 mb-8 md:mb-0">
                    <div className="p-8 rounded-2xl bg-gradient-to-bl from-card to-muted/20 border-2 border-primary/20 shadow-xl md:mr-auto">
                      <div className="inline-block px-4 py-1 rounded-full bg-gradient-to-r from-primary to-primary/80 text-primary-foreground text-sm font-bold mb-4">
                        Today & Beyond
                      </div>
                      <h3 className="text-2xl font-bold mb-3">The Future</h3>
                      <p className="text-muted-foreground">
                        We're constantly innovating—adding new features,
                        partnering with more theaters, and making movie-going
                        even more magical. This is just the beginning.
                      </p>
                    </div>
                  </div>
                  <div className="hidden md:block md:w-1/2" />
                </div>
                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-gradient-to-r from-primary to-primary/80 border-4 border-background shadow-lg hidden md:block" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What Makes Us Different */}
      <section className="py-24 bg-gradient-to-t from-muted/20 via-background to-background relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-primary/5 via-transparent to-muted/10 rounded-full blur-3xl" />

        <div className="container mx-auto px-4 relative z-10">
          <div data-aos="fade-up" className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-bold mb-6">
              <span className="bg-gradient-to-r from-foreground via-primary to-foreground bg-clip-text text-transparent">
                What Makes Us Different
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
            <div
              data-aos="flip-left"
              data-aos-delay="100"
              className="group p-8 rounded-3xl bg-gradient-to-br from-card via-card to-primary/5 border-2 border-border/50 hover:border-primary/50 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
            >
              <div className="text-5xl mb-6 group-hover:scale-110 transition-transform duration-300">
                ⚡
              </div>
              <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">
                Lightning Fast
              </h3>
              <p className="text-muted-foreground text-sm">
                Book tickets in under 30 seconds with our optimized flow
              </p>
            </div>

            <div
              data-aos="flip-left"
              data-aos-delay="200"
              className="group p-8 rounded-3xl bg-gradient-to-br from-card via-card to-primary/5 border-2 border-border/50 hover:border-primary/50 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
            >
              <div className="text-5xl mb-6 group-hover:scale-110 transition-transform duration-300">
                🎨
              </div>
              <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">
                Beautiful Design
              </h3>
              <p className="text-muted-foreground text-sm">
                Aesthetically pleasing interface that's a joy to use
              </p>
            </div>

            <div
              data-aos="flip-left"
              data-aos-delay="300"
              className="group p-8 rounded-3xl bg-gradient-to-br from-card via-card to-primary/5 border-2 border-border/50 hover:border-primary/50 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
            >
              <div className="text-5xl mb-6 group-hover:scale-110 transition-transform duration-300">
                🔐
              </div>
              <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">
                Fort Knox Security
              </h3>
              <p className="text-muted-foreground text-sm">
                Enterprise-grade encryption protects your data
              </p>
            </div>

            <div
              data-aos="flip-left"
              data-aos-delay="400"
              className="group p-8 rounded-3xl bg-gradient-to-br from-card via-card to-primary/5 border-2 border-border/50 hover:border-primary/50 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
            >
              <div className="text-5xl mb-6 group-hover:scale-110 transition-transform duration-300">
                💬
              </div>
              <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">
                24/7 Support
              </h3>
              <p className="text-muted-foreground text-sm">
                Always here when you need help or have questions
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Big CTA with unique design */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-background to-muted/20" />
        <div className="absolute inset-0 bg-gradient-to-tl from-primary/10 via-transparent to-muted/10" />

        {/* Animated background elements */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-gradient-to-br from-primary/20 to-transparent rounded-full blur-3xl animate-pulse" />
        <div
          className="absolute bottom-0 right-1/4 w-96 h-96 bg-gradient-to-tl from-muted/30 to-transparent rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: "1.5s" }}
        />

        <div className="container mx-auto px-4 relative z-10">
          <div data-aos="zoom-in" className="max-w-4xl mx-auto text-center">
            <div className="inline-block mb-8 p-2 rounded-full bg-gradient-to-r from-primary/20 to-primary/10 backdrop-blur-sm">
              <div className="px-8 py-4 rounded-full bg-gradient-to-r from-primary to-primary/90">
                <span className="text-primary-foreground font-bold">
                  🎬 Ready for Your Next Movie?
                </span>
              </div>
            </div>

            <h2 className="text-5xl md:text-7xl font-black mb-8">
              <span className="bg-gradient-to-r from-foreground via-primary to-foreground bg-clip-text text-transparent">
                Experience the
              </span>
              <br />
              <span className="bg-gradient-to-r from-primary via-primary/80 to-primary/60 bg-clip-text text-transparent">
                BookTix Difference
              </span>
            </h2>

            <p className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-2xl mx-auto leading-relaxed">
              Join thousands of movie lovers who've already discovered a better
              way to book tickets.
            </p>

            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <Link to="/movies">
                <Button
                  size="lg"
                  className="text-xl px-12 py-8 shadow-2xl hover:shadow-primary/30 transition-all duration-300 bg-gradient-to-r from-primary via-primary to-primary/90 hover:scale-110 group"
                >
                  Start Booking Now
                  <svg
                    className="w-6 h-6 ml-2 group-hover:translate-x-1 transition-transform"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <polyline points="12 5 19 12 12 19" />
                  </svg>
                </Button>
              </Link>
            </div>

            <p className="text-sm text-muted-foreground mt-8">
              No credit card required • Instant access • Cancel anytime
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
