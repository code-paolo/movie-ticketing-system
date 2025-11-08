import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { MainLayout } from "./layout/main-layout";
import { LandingPage } from "./features/landing/landing-page";
import { AboutPage } from "./features/about/about-page";
import { MoviesPage } from "./features/movies/movies-page";
import { CategoriesPage } from "./features/categories/categories-page";
import { AssessmentPage } from "./features/assessment/assessment-page";
import { SearchResultsPage } from "./features/movies/search-results-page";
import { MovieDetailsPage } from "./features/movies/movie-details-page";
import { CartPage } from "./features/cart/cart-page";
import { CheckoutPage } from "./features/checkout/checkout-page";
import { RoadmapPage } from "./features/roadmap/roadmap-page";
import { TermsOfServicePage } from "./features/legal/terms-of-service-page";
import { PrivacyPolicyPage } from "./features/legal/privacy-policy-page";
import { CookiePolicyPage } from "./features/legal/cookie-policy-page";
import { FAQPage } from "./features/faq/faq-page";
import { ContactUsPage } from "./features/contact/contact-us-page";
import { HelpCenterPage } from "./features/help/help-center-page";
import { HowItWorksPage } from "./features/how-it-works/how-it-works-page";
import { ForgotPasswordPage } from "./features/auth/forgot-password-page";
import "./index.css";

function App() {
  return (
    <Router>
      s
      <MainLayout>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/movies" element={<MoviesPage />} />
          <Route path="/categories" element={<CategoriesPage />} />
          <Route path="/assessment" element={<AssessmentPage />} />
          <Route path="/search" element={<SearchResultsPage />} />
          <Route path="/movie/:id" element={<MovieDetailsPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/roadmap" element={<RoadmapPage />} />
          <Route path="/terms" element={<TermsOfServicePage />} />
          <Route path="/privacy" element={<PrivacyPolicyPage />} />
          <Route path="/cookies" element={<CookiePolicyPage />} />
          <Route path="/faq" element={<FAQPage />} />
          <Route path="/contact" element={<ContactUsPage />} />
          <Route path="/help" element={<HelpCenterPage />} />
          <Route path="/how-it-works" element={<HowItWorksPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        </Routes>
      </MainLayout>
    </Router>
  );
}

export default App;
