import { Toaster } from "react-hot-toast";

export default function ShowToast() {
  return (
    <Toaster
      position="top-center"
      toastOptions={{
        duration: 3000,
        style: {
          background: "hsl(var(--background))",
          color: "hsl(var(--foreground))",
          border: "1px solid hsl(var(--border))",
          padding: "16px",
          fontSize: "14px",
        },
        success: {
          style: {
            background: "hsl(143 85% 96%)",
            color: "hsl(140 100% 27%)",
            border: "1px solid hsl(141 78% 85%)",
          },
          iconTheme: {
            primary: "hsl(142 76% 36%)",
            secondary: "hsl(143 85% 96%)",
          },
        },
        error: {
          style: {
            background: "hsl(0 86% 97%)",
            color: "hsl(0 74% 42%)",
            border: "1px solid hsl(0 86% 90%)",
          },
          iconTheme: {
            primary: "hsl(0 84% 60%)",
            secondary: "hsl(0 86% 97%)",
          },
        },
      }}
    />
  );
}
