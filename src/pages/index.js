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
  return (
    <>
      <Head>
        <title>TZDKH - Wear Confidence. Live Bold.</title>
        <meta
          name="description"
          content="TZDKH is more than a clothing label — it's a lifestyle built on confidence, creativity, and individuality. Style that speaks for itself."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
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
