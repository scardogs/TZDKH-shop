import Head from "next/head";
import { Box } from "@chakra-ui/react";
import {
  Header,
  HeroSection,
  AboutSection,
  CosplaySection,
  MediaSection,
  NewsletterSection,
  Footer,
} from "../components";

export default function Home() {
  const siteUrl = "https://tzdkh.com"; // Replace with your actual domain
  const title = "TZDKH - Wear Confidence. Live Bold.";
  const description =
    "TZDKH is more than a clothing label — it's a lifestyle built on confidence, creativity, and individuality. Discover streetwear that helps you express who you are. Shop the latest collection now.";
  const image = `${siteUrl}/og-image.jpg`; // You'll need to add this image

  return (
    <>
      <Head>
        {/* Primary Meta Tags */}
        <title>{title}</title>
        <meta name="title" content={title} />
        <meta name="description" content={description} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta
          name="keywords"
          content="TZDKH, streetwear, fashion, clothing, lifestyle brand, urban fashion, confidence, bold style, trendy clothes"
        />
        <meta name="author" content="TZDKH" />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href={siteUrl} />

        {/* Open Graph / Facebook */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content={siteUrl} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:image" content={image} />
        <meta property="og:site_name" content="TZDKH" />
        <meta property="og:locale" content="en_US" />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:url" content={siteUrl} />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={description} />
        <meta name="twitter:image" content={image} />

        {/* Additional SEO tags */}
        <meta name="theme-color" content="#fbbf24" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta
          name="apple-mobile-web-app-status-bar-style"
          content="black-translucent"
        />

        {/* Structured Data - JSON-LD */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "ClothingStore",
              name: "TZDKH",
              description: description,
              url: siteUrl,
              logo: `${siteUrl}/logo.png`,
              image: image,
              priceRange: "$$",
              address: {
                "@type": "PostalAddress",
                addressCountry: "US",
              },
              sameAs: [
                // Add your social media links here
                "https://www.instagram.com/tzdkh",
                "https://www.facebook.com/tzdkh",
                "https://twitter.com/tzdkh",
              ],
            }),
          }}
        />
      </Head>

      <Box position="relative" overflow="hidden">
        <Header />
        <HeroSection />
        <AboutSection />
        <CosplaySection />
        <MediaSection />
        <NewsletterSection />
        <Footer />
      </Box>
    </>
  );
}
