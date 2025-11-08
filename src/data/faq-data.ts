export interface FAQItem {
  id: number;
  question: string;
  answer: string;
  category: string;
}
export const faqData: FAQItem[] = [
  // Booking & Tickets
  {
    id: 1,
    question: "How do I book tickets on BookTix?",
    answer:
      "Booking tickets is easy! Browse our movie catalog, select your preferred movie, choose your showtime, add tickets to your cart, and proceed to checkout. You'll receive your digital tickets via email instantly after payment.",
    category: "Booking & Tickets",
  },
  {
    id: 2,
    question: "Can I cancel or modify my booking?",
    answer:
      "Yes, you can cancel or modify your booking up to 2 hours before the showtime. Simply go to your order history in your account dashboard and select the booking you wish to modify or cancel. Refunds are processed within 5-7 business days.",
    category: "Booking & Tickets",
  },
  {
    id: 3,
    question: "How will I receive my tickets?",
    answer:
      "Your tickets will be sent to your email address immediately after successful payment. You can also access them from your account dashboard. Simply show the digital ticket (QR code) on your phone at the theater entrance.",
    category: "Booking & Tickets",
  },
  {
    id: 4,
    question: "Can I book tickets for multiple movies at once?",
    answer:
      "Yes! Add tickets from different movies to your cart and check out all at once. Your tickets will be organized by movie and showtime in your confirmation email.",
    category: "Booking & Tickets",
  },

  // Payment & Pricing
  {
    id: 5,
    question: "What payment methods do you accept?",
    answer:
      "We accept all major credit and debit cards (Visa, Mastercard, American Express), PayPal, and digital wallets. All payments are securely processed through Stripe.",
    category: "Payment & Pricing",
  },
  {
    id: 6,
    question: "Are there any additional fees?",
    answer:
      "The price you see is the price you pay! We don't charge any hidden booking fees. The ticket price includes all applicable taxes.",
    category: "Payment & Pricing",
  },
  {
    id: 7,
    question: "Do you offer student or senior discounts?",
    answer:
      "Yes! We offer special discounts for students (with valid ID) and seniors (65+). Select the discount option during checkout and present your ID at the theater.",
    category: "Payment & Pricing",
  },
  {
    id: 8,
    question: "Can I get a refund if I miss my show?",
    answer:
      "Unfortunately, tickets cannot be refunded if you miss your showtime. However, you can cancel or modify your booking up to 2 hours before the scheduled showtime for a full refund.",
    category: "Payment & Pricing",
  },

  // Account & Profile
  {
    id: 9,
    question: "Do I need an account to book tickets?",
    answer:
      "While you can browse movies without an account, you'll need to create one to complete a booking. This helps us keep track of your orders and provide better service.",
    category: "Account & Profile",
  },
  {
    id: 10,
    question: "How do I reset my password?",
    answer:
      'Click on the "Login" button and then select "Forgot Password". Enter your registered email address, and we\'ll send you a link to reset your password.',
    category: "Account & Profile",
  },
  {
    id: 11,
    question: "Can I save my favorite movies?",
    answer:
      "Yes! Once you create an account, you can save movies to your favorites list for quick access. We'll also notify you about new showtimes for your favorite movies.",
    category: "Account & Profile",
  },

  // Technical & Support
  {
    id: 12,
    question: "What should I do if I didn't receive my tickets?",
    answer:
      "First, check your spam/junk folder. If you still can't find them, visit your account dashboard where all your bookings are stored. If the issue persists, contact our support team via the chat widget or email support@booktix.com.",
    category: "Technical & Support",
  },
  {
    id: 13,
    question: "Is my payment information secure?",
    answer:
      "Absolutely! We use industry-standard SSL encryption and partner with Stripe for payment processing. We never store your complete card details on our servers.",
    category: "Technical & Support",
  },
  {
    id: 14,
    question: "What if the website is not working properly?",
    answer:
      "Try clearing your browser cache and cookies, or try a different browser. If the issue persists, please report it using our support chat widget or email us at support@booktix.com with details about the problem.",
    category: "Technical & Support",
  },
  {
    id: 15,
    question: "Can I use BookTix on my mobile device?",
    answer:
      "Yes! BookTix is fully responsive and works seamlessly on all devices including smartphones and tablets. We're also working on dedicated mobile apps for iOS and Android.",
    category: "Technical & Support",
  },

  // Theater & Showtime
  {
    id: 16,
    question: "How early should I arrive at the theater?",
    answer:
      "We recommend arriving at least 15-20 minutes before your showtime to allow time for entry, finding your seat, and any refreshments you might want.",
    category: "Theater & Showtime",
  },
  {
    id: 17,
    question: "What if I arrive late to the movie?",
    answer:
      "Entry policies vary by theater, but most allow entry up to 20 minutes after the showtime. However, we recommend arriving on time to enjoy the full experience. Late entry may not be permitted for certain premium formats.",
    category: "Theater & Showtime",
  },
  {
    id: 18,
    question: "Can I choose my seats?",
    answer:
      "Seat selection is currently determined by the theater. We're working on adding a seat selection feature to allow you to choose your preferred seats during booking.",
    category: "Theater & Showtime",
  },
];

export const faqCategories = [
  "All",
  "Booking & Tickets",
  "Payment & Pricing",
  "Account & Profile",
  "Technical & Support",
  "Theater & Showtime",
];

// Helper function to get FAQs by category
export const getFAQsByCategory = (category: string): FAQItem[] => {
  if (category === "All") return faqData;
  return faqData.filter((faq) => faq.category === category);
};

// Helper function to get popular FAQs
export const getPopularFAQs = (limit: number = 5): FAQItem[] => {
  // Return the first few FAQs (you can customize this based on actual popularity metrics)
  return faqData.slice(0, limit);
};
