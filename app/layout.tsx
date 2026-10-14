import "@unocss/reset/sanitize/sanitize.css";
import "@unocss/reset/tailwind.css";
import "@/styles/reset.css";
import "@/styles/uno.css"; // compiled styles from unocss cli // unocss only create styles for icons (svg-in-css icons with unocss icon preset), other calsses are handled with tailwind
import "@/styles/globals.css";
import "@/public/fonts/nohemi/css/nohemi.css";
import "@/public/fonts/geist/css/geist.css";
import "@/public/fonts/space-mono/css/space-mono.css";
import Footer from "@/components/Footer";
import Header from "@/components/header";
import SideMenu from "@/components/SideNav";
import GlobalProvider from "@/components/Provider";
import type { Metadata } from "next";

const title = "Mecheyev S.";
const description = "A Software Engineer";

export const metadata: Metadata = {
  title: {
    template: "%s | Mecheyev S.",
    default: "Mecheyev S.",
  },
  alternates: {
    // canonical: '/blog',
  },
  description: description,
  metadataBase: new URL("https://mecheyev.dev"),
  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false,
    },
  },
  twitter: {
    card: "summary_large_image",
    title: title,
    description: description,
    creator: title,
    images: ["https://mecheyev.dev/opengraph-image.jpg"], // Must be an absolute URL
  },
  openGraph: {
    title: title,
    description: description,
    url: "",
    siteName: "Mecheyev S.",
    images: [
      {
        url: "https://mecheyev.dev/opengraph-image.jpg", // Must be an absolute URL
        width: 1200,
        height: 630,
      },
    ],
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html className="dark-theme style-scroll-bar" lang="en">
      <head>
        <script defer data-domain="mecheyev .dev" src="https://plausible.io/js/script.js"></script>
      </head>
      <body className={`dark-theme bg-base1 c-base12 relative isolate`}>
        <GlobalProvider>
          {/* overflow-clip keeps the large background glows from extending the scrollable area */}
          <div className={`side-menu-container isolate h-full  overflow-clip  mx-auto max-w-screen  `}>
            <div className="main grid max-w-screen isolate" style={{ gridTemplateRows: "auto 1fr auto" }}>
              <Header />
              <main className={`  max-w-screen `}>{children}</main>
              <Footer />
            </div>
            {<SideMenu />}
          </div>
        </GlobalProvider>
      </body>
    </html>
  );
}
