import Head from "next/head";
import { Box } from "@chakra-ui/react";
import { Header, Footer } from "../components";
import ShopHero from "../components/ShopHero";
import ProductsGrid from "../components/ProductsGrid";

export default function Shop() {
  return (
    <>
      <Head>
        <title>Shop - TZDKH | Wear Confidence. Live Bold.</title>
        <meta
          name="description"
          content="Shop the latest TZDKH streetwear collection. Bold statements, quality craftsmanship, authentic street style."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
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
