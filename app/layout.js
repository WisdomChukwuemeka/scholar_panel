import { Newsreader, Inter } from "next/font/google";
import "./globals.css";
import { Header } from "./components/header";
import { Footer } from "./components/footer";
import JournivoGuide from "./components/JournivoGuide";
import Providers from "./providers";
// import ProtectedRoute from "./components/protectedRoute";
// import ProtectedRoute from "./components/protectedRoute"; // Keep commented if not using client-side fallback

/*
  Journivo — "Paper & Ink" editorial typography (2026-12-01 restyle)
  Newsreader: editorial serif for headings — a modern academic-journal
  voice, different from the earlier Playfair Display versions.
  Inter: clean humanist sans for body and UI.
*/
const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  style: ["normal", "italic"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata = {
  title: {
    default: "Journivo",
    template: "%s | Journivo",
  },
  description: "Journivo is an open-access academic publishing platform. Professors and scholars publish journals, articles and books here — peer-reviewed, and shared openly with the world.",
  url: "https://www.journivo.com", // replace with your domain
  siteName: "Journivo",
  keywords: [
    "Journivo",
    "Journal Publishing",
    "Academic Publishing",
    "Research Articles",
    "Open Access",
    "Peer-Reviewed Journals",
    "Scholarly Articles",
    "Conference Proceedings",
    "Research Dissemination",
    "Editorial Services",
    "Academic Journals",
    "Research Publication",
    "Scientific Journals",
    "Publishing Platform",
    "Research Community",
  ],
  icons: {
    icon: "/logo/logo.png",
  },
  openGraph: {
    title: "Journivo",
    description: "Journivo is an open-access academic publishing platform. Professors and scholars publish journals, articles and books here — peer-reviewed, and shared openly with the world.",
    images: [
      {
        url: "/logo/logo.png",
        width: 800, // Replace with actual dimensions
        height: 600,
        alt: "Journivo Logo",
      },
    ],
    siteName: "Journivo", // Enhances Facebook/OG previews
    type: "website", // Optional but good
  },
  twitter: {
    card: "summary_large_image",
    title: "Journivo",
    description: "Journivo is an open-access academic publishing platform. Professors and scholars publish journals, articles and books here — peer-reviewed, and shared openly with the world.",
    images: [
      {
        url: "/logo/logo.png",
        width: 800,
        height: 600,
        alt: "Journivo Logo",
      },
    ],
  },
  // Optional: Add robots if needed
  robots: "index, follow",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`flex w-full flex-col min-h-screen bg-[#FAF8F3] text-[#1C1A16] ${newsreader.variable} ${inter.variable} antialiased`}
      >
        <Providers>
          {/* Header */}
          <Header />
          {/* Main fills space between header and footer */}
          {/* <ProtectedRoute> */}
          <main className="flex-grow w-full">
            {children}
          </main>
          {/* </ProtectedRoute> */}
          {/* Footer stays at bottom */}
          <Footer />
          {/* On-site guide: rule-based, client-side only (see JournivoGuide.jsx).
              It never opens by itself — only when the visitor taps its button. */}
          <JournivoGuide />
        </Providers>
      </body>
    </html>
  );
}
