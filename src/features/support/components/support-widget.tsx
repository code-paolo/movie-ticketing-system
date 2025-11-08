import { useState } from "react";
import toast from "react-hot-toast";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ChatbotModal } from "@/features/support/components/chatbot-modal";
import { ReportIssueModal } from "@/features/report/components/report-issue-modal";

export const SupportWidget = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isChatbotOpen, setIsChatbotOpen] = useState(false);
  const [isChatbotMinimized, setIsChatbotMinimized] = useState(false);
  const [isReportOpen, setIsReportOpen] = useState(false);

  const handleChatbotClick = () => {
    // If chatbot is already open or minimized, show notification
    if (isChatbotOpen || isChatbotMinimized) {
      toast("Brook AI session is already active", {
        icon: "ℹ️",
      });
      setIsMenuOpen(false);
      return;
    }

    setIsMenuOpen(false);
    setIsChatbotOpen(true);
    setIsChatbotMinimized(false);
  };

  const handleMinimize = () => {
    setIsChatbotMinimized(true);
  };

  const handleMaximize = () => {
    setIsChatbotMinimized(false);
  };

  const handleClose = () => {
    setIsChatbotOpen(false);
    setIsChatbotMinimized(false);
  };

  const handleReportClick = () => {
    setIsMenuOpen(false);
    setIsReportOpen(true);
  };

  return (
    <>
      {/* Floating Button - Always visible */}
      <Button
        onClick={() => setIsMenuOpen(!isMenuOpen)}
        className="fixed bottom-6 right-6 z-40 h-14 w-14 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 p-0"
        title="Get Support"
      >
        {isMenuOpen ? (
          <svg
            className="w-6 h-6"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        ) : (
          <svg
            className="w-6 h-6"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
          </svg>
        )}
      </Button>

      {/* Options Menu */}
      {isMenuOpen && (
        <Card className="fixed bottom-24 right-6 z-40 w-72 shadow-2xl border-border/50 animate-in fade-in slide-in-from-bottom-2 duration-300">
          <CardContent className="p-4 space-y-3">
            <div className="text-center mb-2">
              <h3 className="font-semibold text-lg mb-1">How can we help?</h3>
              <p className="text-sm text-muted-foreground">
                Choose an option below
              </p>
            </div>

            {/* Chatbot Option */}
            <button
              onClick={handleChatbotClick}
              disabled={isChatbotOpen || isChatbotMinimized}
              className={`w-full p-4 rounded-lg border border-border/50 transition-all duration-200 text-left group relative ${
                isChatbotOpen || isChatbotMinimized
                  ? "opacity-60 cursor-not-allowed bg-muted/30"
                  : "hover:border-primary/50 hover:bg-muted/50"
              }`}
            >
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                  <svg
                    className="w-5 h-5 text-primary-foreground"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                    <circle cx="9" cy="10" r="1" fill="currentColor" />
                    <circle cx="12" cy="10" r="1" fill="currentColor" />
                    <circle cx="15" cy="10" r="1" fill="currentColor" />
                  </svg>
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold mb-1 flex items-center gap-2">
                    Chat with Brook
                    {(isChatbotOpen || isChatbotMinimized) && (
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 font-medium">
                        Active
                      </span>
                    )}
                  </h4>
                  <p className="text-xs text-muted-foreground">
                    {isChatbotOpen || isChatbotMinimized
                      ? "Session is already active"
                      : "Get instant answers from our AI assistant"}
                  </p>
                </div>
              </div>
            </button>

            {/* Report Issue Option */}
            <button
              onClick={handleReportClick}
              className="w-full p-4 rounded-lg border border-border/50 hover:border-primary/50 hover:bg-muted/50 transition-all duration-200 text-left group"
            >
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                  <svg
                    className="w-5 h-5 text-primary-foreground"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
                    <line x1="12" y1="9" x2="12" y2="13" />
                    <line x1="12" y1="17" x2="12.01" y2="17" />
                  </svg>
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold mb-1">Report an Issue</h4>
                  <p className="text-xs text-muted-foreground">
                    Submit a bug report or feedback
                  </p>
                </div>
              </div>
            </button>
          </CardContent>
        </Card>
      )}

      {/* Chatbot Modal */}
      <ChatbotModal
        isOpen={isChatbotOpen}
        onClose={handleClose}
        isMinimized={isChatbotMinimized}
        onMinimize={handleMinimize}
        onMaximize={handleMaximize}
      />

      {/* Report Issue Modal */}
      <ReportIssueModal
        isOpen={isReportOpen}
        onClose={() => setIsReportOpen(false)}
      />
    </>
  );
};
