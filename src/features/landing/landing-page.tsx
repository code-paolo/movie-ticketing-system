import { useEffect } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Counter } from "@/components/ui/counter";
import Aos from "aos";
import "aos/dist/aos.css";

export function LandingPage() {
  useEffect(() => {
    Aos.init({
      duration: 800,
      once: true,
      easing: "ease-out-cubic",
    });
  }, []);

  return (
    <div className="min-h-screen overflow-hidden">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-background via-muted/20 to-primary/5 py-24 md:py-40 overflow-hidden">
        {/* Animated gradient background */}
        <div className="absolute inset-0 bg-gradient-to-tr from-primary/5 via-transparent to-muted/10 opacity-50" />

        {/* Decorative elements */}
        <div className="absolute top-20 -left-10 w-80 h-80 bg-gradient-to-br from-primary/10 to-transparent rounded-full blur-3xl animate-pulse" />
        <div
          className="absolute bottom-20 -right-10 w-96 h-96 bg-gradient-to-tl from-primary/15 to-transparent rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: "700ms" }}
        />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gradient-to-r from-muted/10 via-primary/5 to-muted/10 rounded-full blur-3xl" />

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-5xl mx-auto text-center">
            <div
              data-aos="fade-up"
              data-aos-delay="100"
              className="inline-block mb-6 px-4 py-2 rounded-full bg-gradient-to-r from-primary/10 to-primary/5 border border-primary/20"
            >
              <span className="text-sm font-medium bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
                🎬 Welcome to BookTix
              </span>
            </div>

            <h1
              data-aos="fade-up"
              data-aos-delay="200"
              className="text-5xl md:text-7xl lg:text-8xl font-bold mb-8 leading-tight"
            >
              <span className="bg-gradient-to-r from-foreground via-foreground to-foreground/60 bg-clip-text text-transparent">
                Your Ultimate
              </span>
              <br />
              <span className="bg-gradient-to-r from-primary via-primary to-primary/80 bg-clip-text text-transparent">
                Movie Experience
              </span>
            </h1>

            <p
              data-aos="fade-up"
              data-aos-delay="300"
              className="text-xl md:text-2xl text-muted-foreground mb-10 max-w-3xl mx-auto leading-relaxed"
            >
              Discover, book, and enjoy the latest blockbusters with BookTix.
              Fast, secure, and convenient ticket booking at your fingertips.
            </p>

            <div
              data-aos="fade-up"
              data-aos-delay="400"
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            >
              <Link to="/movies">
                <Button
                  size="lg"
                  className="text-lg px-10 py-7 shadow-2xl hover:shadow-primary/25 transition-all duration-300 bg-gradient-to-r from-primary to-primary/90 hover:scale-105"
                >
                  Browse Movies
                  <svg
                    className="w-5 h-5 ml-2"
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
              <Link to="/about">
                <Button
                  size="lg"
                  variant="outline"
                  className="text-lg px-10 py-7 backdrop-blur-sm bg-background/50 border-2 hover:bg-muted/50 transition-all duration-300 hover:scale-105"
                >
                  Learn More
                </Button>
              </Link>
            </div>

            {/* Stats Section */}
            <div
              data-aos="fade-up"
              data-aos-delay="500"
              className="mt-16 grid grid-cols-3 gap-8 max-w-2xl mx-auto"
            >
              <div className="text-center">
                <Counter
                  end={1000}
                  suffix="+"
                  duration={2500}
                  className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent mb-2"
                />
                <div className="text-sm text-muted-foreground">
                  Movies Available
                </div>
              </div>
              <div className="text-center">
                <Counter
                  end={50000}
                  suffix="+"
                  duration={2500}
                  className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent mb-2"
                />
                <div className="text-sm text-muted-foreground">
                  Happy Customers
                </div>
              </div>
              <div className="text-center">
                <Counter
                  end={100}
                  suffix="%"
                  duration={2000}
                  className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent mb-2"
                />
                <div className="text-sm text-muted-foreground">
                  Secure Payments
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-gradient-to-b from-background via-muted/5 to-background relative overflow-hidden">
        {/* Decorative gradients */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-gradient-to-br from-primary/5 to-transparent rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-gradient-to-tl from-muted/20 to-transparent rounded-full blur-3xl" />

        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-20">
            <div
              data-aos="fade-up"
              className="inline-block mb-4 px-4 py-2 rounded-full bg-gradient-to-r from-muted/20 to-muted/10 border border-border"
            >
              <span className="text-sm font-medium">✨ Features</span>
            </div>
            <h2
              data-aos="fade-up"
              data-aos-delay="100"
              className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-foreground to-foreground/80 bg-clip-text text-transparent"
            >
              Why Choose BookTix?
            </h2>
            <p
              data-aos="fade-up"
              data-aos-delay="200"
              className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto"
            >
              Experience the future of movie ticket booking with our seamless
              platform
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {/* Feature 1 */}
            <div
              data-aos="fade-up"
              data-aos-delay="100"
              className="group p-8 rounded-2xl bg-gradient-to-br from-card via-card to-muted/20 border border-border/50 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
            >
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                <svg
                  className="w-7 h-7 text-primary-foreground"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <circle cx="11" cy="11" r="8" />
                  <path d="m21 21-4.35-4.35" />
                </svg>
              </div>
              <h3 className="text-2xl font-semibold mb-3 group-hover:text-primary transition-colors">
                Easy Search
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Find your favorite movies quickly with our powerful search and
                filter options
              </p>
            </div>

            {/* Feature 2 */}
            <div
              data-aos="fade-up"
              data-aos-delay="200"
              className="group p-8 rounded-2xl bg-gradient-to-br from-card via-card to-muted/20 border border-border/50 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
            >
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                <svg
                  className="w-7 h-7 text-primary-foreground"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                  <polyline points="9 22 9 12 15 12 15 22" />
                </svg>
              </div>
              <h3 className="text-2xl font-semibold mb-3 group-hover:text-primary transition-colors">
                Instant Booking
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Book your tickets in seconds with our streamlined checkout
                process
              </p>
            </div>

            {/* Feature 3 */}
            <div
              data-aos="fade-up"
              data-aos-delay="300"
              className="group p-8 rounded-2xl bg-gradient-to-br from-card via-card to-muted/20 border border-border/50 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
            >
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                <svg
                  className="w-7 h-7 text-primary-foreground"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <rect x="1" y="4" width="22" height="16" rx="2" ry="2" />
                  <line x1="1" y1="10" x2="23" y2="10" />
                </svg>
              </div>
              <h3 className="text-2xl font-semibold mb-3 group-hover:text-primary transition-colors">
                Secure Payments
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Your transactions are safe with our secure payment gateway
                powered by Stripe
              </p>
            </div>

            {/* Feature 4 */}
            <div
              data-aos="fade-up"
              data-aos-delay="400"
              className="group p-8 rounded-2xl bg-gradient-to-br from-card via-card to-muted/20 border border-border/50 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
            >
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                <svg
                  className="w-7 h-7 text-primary-foreground"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <rect x="2" y="7" width="20" height="15" rx="2" ry="2" />
                  <polyline points="17 2 12 7 7 2" />
                </svg>
              </div>
              <h3 className="text-2xl font-semibold mb-3 group-hover:text-primary transition-colors">
                Digital Tickets
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Receive your tickets instantly via email - no printing required
              </p>
            </div>

            {/* Feature 5 */}
            <div
              data-aos="fade-up"
              data-aos-delay="500"
              className="group p-8 rounded-2xl bg-gradient-to-br from-card via-card to-muted/20 border border-border/50 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
            >
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                <svg
                  className="w-7 h-7 text-primary-foreground"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
                </svg>
              </div>
              <h3 className="text-2xl font-semibold mb-3 group-hover:text-primary transition-colors">
                Smart Filters
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Filter by genre, rating, price, and release date to find exactly
                what you want
              </p>
            </div>

            {/* Feature 6 */}
            <div
              data-aos="fade-up"
              data-aos-delay="600"
              className="group p-8 rounded-2xl bg-gradient-to-br from-card via-card to-muted/20 border border-border/50 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
            >
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                <svg
                  className="w-7 h-7 text-primary-foreground"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                </svg>
              </div>
              <h3 className="text-2xl font-semibold mb-3 group-hover:text-primary transition-colors">
                Trusted Platform
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Join thousands of movie lovers who trust BookTix for their
                entertainment needs
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-24 bg-gradient-to-b from-background via-muted/10 to-background relative overflow-hidden">
        {/* Decorative gradients */}
        <div className="absolute top-1/4 right-0 w-96 h-96 bg-gradient-to-bl from-primary/10 to-transparent rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-gradient-to-tr from-muted/20 to-transparent rounded-full blur-3xl" />

        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-20">
            <div
              data-aos="fade-up"
              className="inline-block mb-4 px-4 py-2 rounded-full bg-gradient-to-r from-primary/10 to-primary/5 border border-primary/20"
            >
              <span className="text-sm font-medium">📍 Simple Process</span>
            </div>
            <h2
              data-aos="fade-up"
              data-aos-delay="100"
              className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-foreground to-foreground/80 bg-clip-text text-transparent"
            >
              How It Works
            </h2>
            <p
              data-aos="fade-up"
              data-aos-delay="200"
              className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto"
            >
              Book your movie tickets in just a few simple steps
            </p>
          </div>

          <div className="max-w-6xl mx-auto">
            {/* Step 1 */}
            <div
              data-aos="fade-right"
              data-aos-delay="100"
              className="flex flex-col md:flex-row items-center gap-8 mb-16"
            >
              <div className="flex-shrink-0 relative">
                <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center shadow-2xl shadow-primary/25">
                  <svg
                    className="w-12 h-12 text-primary-foreground"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <circle cx="11" cy="11" r="8" />
                    <path d="m21 21-4.35-4.35" />
                  </svg>
                </div>
                <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-gradient-to-br from-background to-muted border-2 border-primary flex items-center justify-center font-bold text-sm">
                  1
                </div>
              </div>
              <div className="flex-1 text-center md:text-left">
                <h3 className="text-2xl md:text-3xl font-bold mb-3 bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
                  Browse & Search
                </h3>
                <p className="text-muted-foreground text-lg leading-relaxed">
                  Explore our extensive movie catalog. Use smart filters to find
                  movies by genre, rating, or release date. Our powerful search
                  helps you discover your next favorite film instantly.
                </p>
              </div>
              <div className="hidden md:block w-32 h-1 bg-gradient-to-r from-primary/50 to-transparent rounded-full" />
            </div>

            {/* Step 2 */}
            <div
              data-aos="fade-left"
              data-aos-delay="200"
              className="flex flex-col md:flex-row-reverse items-center gap-8 mb-16"
            >
              <div className="flex-shrink-0 relative">
                <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center shadow-2xl shadow-primary/25">
                  <svg
                    className="w-12 h-12 text-primary-foreground"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <circle cx="9" cy="21" r="1" />
                    <circle cx="20" cy="21" r="1" />
                    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
                  </svg>
                </div>
                <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-gradient-to-br from-background to-muted border-2 border-primary flex items-center justify-center font-bold text-sm">
                  2
                </div>
              </div>
              <div className="flex-1 text-center md:text-right">
                <h3 className="text-2xl md:text-3xl font-bold mb-3 bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
                  Add to Cart
                </h3>
                <p className="text-muted-foreground text-lg leading-relaxed">
                  Select your desired movie and add tickets to your cart. Choose
                  the number of tickets you need. Review your selection before
                  proceeding to checkout.
                </p>
              </div>
              <div className="hidden md:block w-32 h-1 bg-gradient-to-l from-primary/50 to-transparent rounded-full" />
            </div>

            {/* Step 3 */}
            <div
              data-aos="fade-right"
              data-aos-delay="300"
              className="flex flex-col md:flex-row items-center gap-8 mb-16"
            >
              <div className="flex-shrink-0 relative">
                <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center shadow-2xl shadow-primary/25">
                  <svg
                    className="w-12 h-12 text-primary-foreground"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <rect x="1" y="4" width="22" height="16" rx="2" ry="2" />
                    <line x1="1" y1="10" x2="23" y2="10" />
                  </svg>
                </div>
                <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-gradient-to-br from-background to-muted border-2 border-primary flex items-center justify-center font-bold text-sm">
                  3
                </div>
              </div>
              <div className="flex-1 text-center md:text-left">
                <h3 className="text-2xl md:text-3xl font-bold mb-3 bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
                  Secure Checkout
                </h3>
                <p className="text-muted-foreground text-lg leading-relaxed">
                  Complete your purchase with our secure payment system powered
                  by Stripe. Your payment information is encrypted and
                  protected. Fast and hassle-free transaction process.
                </p>
              </div>
              <div className="hidden md:block w-32 h-1 bg-gradient-to-r from-primary/50 to-transparent rounded-full" />
            </div>

            {/* Step 4 */}
            <div
              data-aos="fade-left"
              data-aos-delay="400"
              className="flex flex-col md:flex-row-reverse items-center gap-8"
            >
              <div className="flex-shrink-0 relative">
                <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center shadow-2xl shadow-primary/25">
                  <svg
                    className="w-12 h-12 text-primary-foreground"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <rect x="2" y="7" width="20" height="15" rx="2" ry="2" />
                    <polyline points="17 2 12 7 7 2" />
                  </svg>
                </div>
                <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-gradient-to-br from-background to-muted border-2 border-primary flex items-center justify-center font-bold text-sm">
                  4
                </div>
              </div>
              <div className="flex-1 text-center md:text-right">
                <h3 className="text-2xl md:text-3xl font-bold mb-3 bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
                  Get Your Tickets
                </h3>
                <p className="text-muted-foreground text-lg leading-relaxed">
                  Receive your digital tickets instantly via email. Show your
                  e-ticket at the theater entrance. No printing required - just
                  your phone and you're ready to enjoy the show!
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-t from-muted/20 via-background to-background relative overflow-hidden">
        {/* Decorative gradients */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-muted/10 opacity-50" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-primary/10 via-transparent to-primary/5 rounded-full blur-3xl" />

        <div className="container mx-auto px-4 relative z-10">
          <div
            data-aos="zoom-in"
            className="max-w-5xl mx-auto text-center bg-gradient-to-br from-card via-card/95 to-muted/30 rounded-3xl p-12 md:p-16 border border-border/50 shadow-2xl backdrop-blur-sm"
          >
            <div className="inline-block mb-6 px-4 py-2 rounded-full bg-gradient-to-r from-primary/10 to-primary/5 border border-primary/20">
              <span className="text-sm font-medium">🚀 Get Started</span>
            </div>
            <h2 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-foreground to-foreground/80 bg-clip-text text-transparent">
              Ready to Start?
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
              Explore our collection of movies and book your tickets today. Join
              the BookTix community for an unparalleled cinema experience.
            </p>
            <Link to="/movies">
              <Button
                size="lg"
                className="text-lg px-12 py-8 shadow-2xl hover:shadow-primary/25 transition-all duration-300 bg-gradient-to-r from-primary to-primary/90 hover:scale-105"
              >
                Explore Movies Now
                <svg
                  className="w-5 h-5 ml-2"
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
        </div>
      </section>
    </div>
  );
}
