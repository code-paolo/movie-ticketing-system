import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { useCartStore } from "@/stores/cart-store";
import { Button } from "@/components/ui/button";
import { LoginModal } from "./login-modal";
import { ThemeSelector } from "./theme-selector";

export function Navbar() {
  const location = useLocation();
  const totalItems = useCartStore((state) => state.getTotalItems());
  const [loginModalOpen, setLoginModalOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const closeMobileMenu = () => setMobileMenuOpen(false);

  const isActive = (path: string) => {
    if (path === "/") {
      return location.pathname === "/";
    }
    return location.pathname.startsWith(path);
  };

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    // Cleanup on unmount
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [mobileMenuOpen]);

  return (
    <>
      <nav className="border-b bg-gradient-to-r from-background via-background to-muted/20 backdrop-blur-sm sticky top-0 z-50 shadow-sm">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="p-2 rounded-lg bg-gradient-to-br from-primary to-primary/80 text-primary-foreground group-hover:shadow-lg transition-shadow">
              <svg
                className="w-5 h-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <rect x="2" y="7" width="20" height="15" rx="2" ry="2" />
                <polyline points="17 2 12 7 7 2" />
              </svg>
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
              BookTix
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-6">
            <Link to="/" className="nav-link group relative pb-2">
              <span className="flex items-center gap-2 text-sm font-medium transition-colors group-hover:text-primary">
                <svg
                  className="w-4 h-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                  <polyline points="9 22 9 12 15 12 15 22" />
                </svg>
                Home
              </span>
              <span
                className={`absolute bottom-0 left-0 h-0.5 bg-primary transition-all duration-300 ${
                  isActive("/") ? "w-full" : "w-0 group-hover:w-full"
                }`}
              />
            </Link>

            <Link to="/movies" className="nav-link group relative pb-2">
              <span className="flex items-center gap-2 text-sm font-medium transition-colors group-hover:text-primary">
                <svg
                  className="w-4 h-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <rect x="2" y="7" width="20" height="15" rx="2" ry="2" />
                  <polyline points="17 2 12 7 7 2" />
                </svg>
                Movies
              </span>
              <span
                className={`absolute bottom-0 left-0 h-0.5 bg-primary transition-all duration-300 ${
                  isActive("/movies") || isActive("/movie/")
                    ? "w-full"
                    : "w-0 group-hover:w-full"
                }`}
              />
            </Link>

            <Link to="/categories" className="nav-link group relative pb-2">
              <span className="flex items-center gap-2 text-sm font-medium transition-colors group-hover:text-primary">
                <svg
                  className="w-4 h-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <rect x="3" y="3" width="7" height="7" />
                  <rect x="14" y="3" width="7" height="7" />
                  <rect x="14" y="14" width="7" height="7" />
                  <rect x="3" y="14" width="7" height="7" />
                </svg>
                Categories
              </span>
              <span
                className={`absolute bottom-0 left-0 h-0.5 bg-primary transition-all duration-300 ${
                  isActive("/categories") ? "w-full" : "w-0 group-hover:w-full"
                }`}
              />
            </Link>

            <Link to="/roadmap" className="nav-link group relative pb-2">
              <span className="flex items-center gap-2 text-sm font-medium transition-colors group-hover:text-primary">
                <svg
                  className="w-4 h-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                  <polyline points="22 4 12 14.01 9 11.01" />
                </svg>
                Roadmap
              </span>
              <span
                className={`absolute bottom-0 left-0 h-0.5 bg-primary transition-all duration-300 ${
                  isActive("/roadmap") ? "w-full" : "w-0 group-hover:w-full"
                }`}
              />
            </Link>

            <Link to="/cart" className="nav-link group relative pb-2">
              <span className="flex items-center gap-2 text-sm font-medium transition-colors group-hover:text-primary">
                <svg
                  className="w-4 h-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <circle cx="9" cy="21" r="1" />
                  <circle cx="20" cy="21" r="1" />
                  <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
                </svg>
                Cart
                {totalItems > 0 && (
                  <span className="absolute -top-2 -right-3 bg-primary text-primary-foreground text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    {totalItems}
                  </span>
                )}
              </span>
              <span
                className={`absolute bottom-0 left-0 h-0.5 bg-primary transition-all duration-300 ${
                  isActive("/cart") ? "w-full" : "w-0 group-hover:w-full"
                }`}
              />
            </Link>

            <div className="h-6 w-px bg-border" />

            <ThemeSelector />

            <Button
              variant="default"
              onClick={() => setLoginModalOpen(true)}
              className="shadow-md"
            >
              <svg
                className="w-4 h-4 mr-2"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
              Login
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden relative p-2 rounded-md hover:bg-muted transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {totalItems > 0 && (
              <span className="absolute top-0 right-0 bg-primary text-primary-foreground text-xs rounded-full w-5 h-5 flex items-center justify-center">
                {totalItems}
              </span>
            )}
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              strokeWidth="2"
            >
              {mobileMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu Overlay */}
        {mobileMenuOpen && (
          <>
            {/* Backdrop */}
            <div
              className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 md:hidden animate-in fade-in duration-200"
              onClick={closeMobileMenu}
            />

            {/* Mobile Menu */}
            <div className="fixed inset-x-4 top-20 z-50 md:hidden animate-in slide-in-from-top duration-300">
              <div className="bg-gradient-to-br from-card via-card to-card border-2 border-border/50 rounded-2xl shadow-2xl p-6 opacity-100">
                <div className="flex flex-col gap-3">
                  <Link to="/" onClick={closeMobileMenu}>
                    <Button
                      variant="ghost"
                      className="w-full justify-start hover:bg-muted/50 transition-all"
                    >
                      <svg
                        className="w-5 h-5 mr-2"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                        <polyline points="9 22 9 12 15 12 15 22" />
                      </svg>
                      Home
                    </Button>
                  </Link>

                  <Link to="/movies" onClick={closeMobileMenu}>
                    <Button
                      variant="ghost"
                      className="w-full justify-start hover:bg-muted/50 transition-all"
                    >
                      <svg
                        className="w-5 h-5 mr-2"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <rect
                          x="2"
                          y="7"
                          width="20"
                          height="15"
                          rx="2"
                          ry="2"
                        />
                        <polyline points="17 2 12 7 7 2" />
                      </svg>
                      Movies
                    </Button>
                  </Link>

                  <Link to="/categories" onClick={closeMobileMenu}>
                    <Button
                      variant="ghost"
                      className="w-full justify-start hover:bg-muted/50 transition-all"
                    >
                      <svg
                        className="w-5 h-5 mr-2"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <rect x="3" y="3" width="7" height="7" />
                        <rect x="14" y="3" width="7" height="7" />
                        <rect x="14" y="14" width="7" height="7" />
                        <rect x="3" y="14" width="7" height="7" />
                      </svg>
                      Categories
                    </Button>
                  </Link>

                  <Link to="/roadmap" onClick={closeMobileMenu}>
                    <Button
                      variant="ghost"
                      className="w-full justify-start hover:bg-muted/50 transition-all"
                    >
                      <svg
                        className="w-5 h-5 mr-2"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                        <polyline points="22 4 12 14.01 9 11.01" />
                      </svg>
                      Roadmap
                    </Button>
                  </Link>

                  <Link to="/cart" onClick={closeMobileMenu}>
                    <Button
                      variant="ghost"
                      className="w-full justify-start relative hover:bg-muted/50 transition-all"
                    >
                      <svg
                        className="w-5 h-5 mr-2"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <circle cx="9" cy="21" r="1" />
                        <circle cx="20" cy="21" r="1" />
                        <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
                      </svg>
                      Cart
                      {totalItems > 0 && (
                        <span className="ml-auto bg-primary text-primary-foreground text-xs rounded-full px-2 py-0.5">
                          {totalItems}
                        </span>
                      )}
                    </Button>
                  </Link>

                  <div className="my-2 border-t border-border/50" />

                  <div className="px-2">
                    <label className="text-sm text-muted-foreground mb-2 block">
                      Theme
                    </label>
                    <ThemeSelector />
                  </div>

                  <div className="my-2 border-t border-border/50" />

                  <Button
                    variant="default"
                    onClick={() => {
                      setLoginModalOpen(true);
                      closeMobileMenu();
                    }}
                    className="w-full justify-start shadow-md"
                  >
                    <svg
                      className="w-5 h-5 mr-2"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                      <circle cx="12" cy="7" r="4" />
                    </svg>
                    Login
                  </Button>
                </div>
              </div>
            </div>
          </>
        )}
      </nav>

      <LoginModal open={loginModalOpen} onOpenChange={setLoginModalOpen} />
    </>
  );
}
