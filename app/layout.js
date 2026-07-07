import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import CookieConsent from "@/components/CookieConsent";
import { site } from "@/data/siteData";

export const metadata = {
  metadataBase: new URL("https://example.com"),
  title: `${site.name} - الصفحة الرئيسية`,
  description:
    "جمعية خيرية تهدف إلى تقديم خدمات اجتماعية مستدامة للفئات المحتاجة، بما في ذلك المساعدات الغذائية والصحية والتعليمية ومشاريع سقيا الماء.",
  keywords: ["جمعية خيرية", "سقيا الماء", "أعمال خيرية", "تبرعات", "خدمات مجتمعية"],
  openGraph: {
    title: `${site.name} - الصفحة الرئيسية`,
    description:
      "جمعية خيرية تهدف إلى تقديم خدمات اجتماعية مستدامة للفئات المحتاجة.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="true" />
        <link
          href="https://fonts.googleapis.com/css2?family=Markazi+Text:wght@500;600;700&family=Tajawal:wght@400;500;700;800&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: site.name,
              url: "https://example.com",
              logo: "https://example.com/img/logo.webp",
              sameAs: [site.social.facebook, site.social.twitter, site.social.youtube, site.social.instagram],
            }),
          }}
        />
      </head>
      <body>
        <a href="#main-content" className="skip-link">
          الانتقال إلى المحتوى الرئيسى
        </a>
        <Header />
        <main id="main-content">{children}</main>
        <Footer />
        <WhatsAppButton />
        <CookieConsent />
      </body>
    </html>
  );
}
