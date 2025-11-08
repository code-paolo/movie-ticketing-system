import type { ReactNode } from "react";
import { Navbar } from "@/components/shared/navbar";
import { Footer } from "@/components/shared/footer";
import { ScrollToTop } from "@/components/shared/scroll-to-top";
import ShowToast from "@/components/shared/show-toast";
import { SupportWidget } from "@/features/support/components/support-widget";

interface MainLayoutProps {
  children: ReactNode;
}

export const MainLayout = ({ children }: MainLayoutProps) => {
  return (
    <>
      <ScrollToTop />
      <Navbar />
      {children}
      <Footer />
      <ShowToast />
      <SupportWidget />
    </>
  );
};
