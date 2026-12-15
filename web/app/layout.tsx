import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Toaster } from "sonner";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Job Hunter",
  description: "Personal job radar",
};

// "cover" lets the page reach under the iPhone home indicator, so env(safe-area-inset-*) is non-zero.
export const viewport: Viewport = {
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // Collapsed by default; the script restores "expanded" before paint, hence suppressHydrationWarning.
    <html
      lang="en"
      data-sidebar="collapsed"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `if (localStorage.getItem("sidebar") === "expanded") document.documentElement.dataset.sidebar = "expanded";`,
          }}
        />
      </head>
      <body className="flex min-h-full flex-col">
        {children}
        <Toaster position="bottom-right" mobileOffset={{ bottom: 72 }} />
      </body>
    </html>
  );
}
