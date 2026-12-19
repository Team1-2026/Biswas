import type { Metadata } from "next";
import { GTM_CONTAINER_IDS, SITE_URL, DEFAULT_OG_IMAGE } from "@/lib/seo";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Biswas Institute | Premier CA, CMA & Commerce Education",
    template: "%s | Biswas Institute",
  },
  icons: {
    icon: [
      { url: "/images/biswas_icon_only.png", type: "image/png", sizes: "32x32" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    shortcut: "/images/biswas_icon_only.png",
    apple: "/images/biswas_icon_only.png",
  },
  description:
    "Biswas Institute provides expert coaching for CA (Chartered Accountancy), CMA, and B.Com courses with proven rank-producing results and dedicated mentorship.",
  keywords: [
    "Biswas",
    "Biswas Institute",
    "CA Coaching",
    "CMA Coaching",
    "B.Com Coaching",
    "Commerce Academy",
    "Chartered Accountancy",
    "Education for a Brighter Tomorrow",
  ],
  authors: [{ name: "Biswas Institute" }],
  creator: "Biswas Institute",
  publisher: "Biswas Institute",
  openGraph: {
    title: "Biswas Institute | Premier CA, CMA & Commerce Education",
    description:
      "Empowering students with top-tier CA, CMA & B.Com coaching. Join Biswas Institute for academic excellence and career success.",
    siteName: "Biswas Institute",
    locale: "en_IN",
    type: "website",
    images: [{ url: DEFAULT_OG_IMAGE, alt: "Biswas Institute" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Biswas Institute | Premier CA, CMA & Commerce Education",
    description:
      "Empowering students with top-tier CA, CMA & B.Com coaching.",
    images: [DEFAULT_OG_IMAGE],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className="h-full antialiased font-roboto"
      data-scroll-behavior="smooth"
    >
      <head>
        {/* Google Tag Manager: kept first in <head> as Google recommends */}
        <script
          id="gtm-init"
          dangerouslySetInnerHTML={{
            __html: GTM_CONTAINER_IDS.map(
              (id) =>
                `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${id}');`
            ).join("\n"),
          }}
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preload" as="image" href="/images/campus_hero_mobile.webp" type="image/webp" media="(max-width: 1023px)" fetchPriority="high" />
        <link rel="preload" as="image" href="/images/campus_hero_hd.webp" type="image/webp" media="(min-width: 1024px)" fetchPriority="high" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Roboto:ital,wght@0,300;0,400;0,500;0,700;0,900;1,400;1,700&family=Caveat:wght@600;700&display=swap" />
        <link rel="icon" href="/images/biswas_icon_only.webp" type="image/webp" sizes="64x64" />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="shortcut icon" href="/images/biswas_icon_only.webp" type="image/webp" />
        <link rel="apple-touch-icon" href="/images/biswas_icon_only.webp" />
      </head>
      <body className="min-h-full flex flex-col font-roboto">
        {/* Google Tag Manager (noscript) */}
        {GTM_CONTAINER_IDS.map((id) => (
          <noscript key={id}>
            <iframe
              src={`https://www.googletagmanager.com/ns.html?id=${id}`}
              height="0"
              width="0"
              style={{ display: "none", visibility: "hidden" }}
            />
          </noscript>
        ))}
        {children}
      </body>
    </html>
  );
}
