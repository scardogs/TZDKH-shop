import Head from "next/head";
import { Box } from "@chakra-ui/react";
import { Header, Footer } from "../components";
import ShopHero from "../components/ShopHero";
import ProductsGrid from "../components/ProductsGrid";

export default function Shop() {
  const siteUrl = "https://tzdkh.com"; // Replace with your actual domain
  const title = "Shop - TZDKH | Wear Confidence. Live Bold.";
  const description =
    "Shop the latest TZDKH streetwear collection. Bold statements, quality craftsmanship, authentic street style. Free shipping on orders over $50.";
  const image = `${siteUrl}/og-image-shop.jpg`;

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
          content="TZDKH shop, buy streetwear, urban clothing, fashion store, online clothing store, street fashion"
        />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href={`${siteUrl}/shop`} />

        {/* Open Graph / Facebook */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content={`${siteUrl}/shop`} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:image" content={image} />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:url" content={`${siteUrl}/shop`} />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={description} />
        <meta name="twitter:image" content={image} />
      </Head>

      <Box position="relative" overflow="hidden">
        <Header />
        <ShopHero />
        <ProductsGrid />
        <Footer />
      </Box>
    </>
  );
}
