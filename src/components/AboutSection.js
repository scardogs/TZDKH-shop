import {
  Box,
  Container,
  Heading,
  Text,
  Button,
  Grid,
  GridItem,
  Tabs,
  TabList,
  TabPanels,
  Tab,
  TabPanel,
  VStack,
  HStack,
  Flex,
  chakra,
} from "@chakra-ui/react";
import { motion } from "framer-motion";
import { useState } from "react";

const MotionBox = chakra(motion.div);

const AboutSection = () => {
  const [activeTab, setActiveTab] = useState(0);

  const tabContent = [
    {
      title: "WHAT'S NEW",
      content: {
        heading: "WHAT'S NEW",
        text: "Whether you're into clean minimalist fits or bold streetwear statements, TZDKH delivers quality, comfort, and style that speaks for itself. New arrivals include statement pieces that turn heads and essentials that keep you comfortable all day.",
        button: "VIEW NEW ARRIVALS",
      },
    },
    {
      title: "COLLECTIONS",
      content: {
        heading: "FEATURED COLLECTIONS",
        text: "Explore our curated collections designed for every style and occasion. From street-level essentials to statement pieces that make bold declarations, we've got everything you need to express your unique story.",
        button: "BROWSE COLLECTIONS",
      },
    },
    {
      title: "STORY",
      content: {
        heading: "OUR STORY",
        text: "TZDKH represents a movement — combining bold expression, quality craftsmanship, and authentic street style. Every design tells a story of individuality and drive. Whether you wear it casually or make it a statement, TZDKH ensures you look sharp and feel unstoppable.",
        button: "LEARN MORE",
      },
    },
    {
      title: "VALUES",
      content: {
        heading: "CORE VALUES",
        text: "Our mission is to inspire confidence and self-expression through fashion. We build a community that wears their story with pride. Core Values: Authenticity • Style • Comfort • Creativity",
        button: "JOIN THE MOVEMENT",
      },
    },
    {
      title: "LIFESTYLE",
      content: {
        heading: "LIFESTYLE PHILOSOPHY",
        text: "Feel Good. Look Better. At TZDKH, comfort meets character. Whether you're out chasing dreams or just chilling with your crew — we've got you covered, literally. Wear your story with TZDKH.",
        button: "LIVE THE VIBE",
      },
    },
  ];

  return (
    <Box bg="edgerunners.yellow" py={20} position="relative">
      <Container maxW="container.xl">
        <VStack spacing={12} align="start">
          {/* Section Header */}
          <MotionBox
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <VStack align="start" spacing={4}>
              <Heading
                size="3xl"
                color="black"
                fontWeight="black"
                letterSpacing="wider"
              >
                ABOUT THE SHOP
              </Heading>
              <Heading
                size="xl"
                color="black"
                fontWeight="bold"
                letterSpacing="wide"
              >
                WELCOME TO ILO CITY
              </Heading>
              <Text fontSize="lg" color="black" maxW="2xl">
                TZUKH ILOILO is the ultimate destination for cyberpunk fashion
                and gear. We bring the aesthetic of Night City to your wardrobe
                with authentic, high-quality pieces that capture the spirit of
                the Edgerunners.
              </Text>
            </VStack>
          </MotionBox>

          {/* Content Tabs */}
          <Box w="100%">
            <Tabs
              index={activeTab}
              onChange={setActiveTab}
              variant="unstyled"
              colorScheme="yellow"
            >
              <TabList
                flexWrap="wrap"
                gap={4}
                borderBottom="2px solid"
                borderColor="black"
                pb={4}
              >
                {tabContent.map((tab, index) => (
                  <Tab
                    key={index}
                    fontWeight="bold"
                    fontSize="lg"
                    color="black"
                    _selected={{
                      color: "black",
                      borderBottom: "4px solid",
                      borderColor: "black",
                    }}
                    _hover={{
                      color: "gray.700",
                    }}
                    px={6}
                    py={3}
                  >
                    {tab.title}
                  </Tab>
                ))}
              </TabList>

              <TabPanels mt={8}>
                {tabContent.map((tab, index) => (
                  <TabPanel key={index} p={0}>
                    <MotionBox
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5 }}
                    >
                      <Grid
                        templateColumns={{ base: "1fr", lg: "1fr 1fr" }}
                        gap={12}
                        align="center"
                      >
                        <GridItem>
                          <VStack align="start" spacing={6}>
                            <Heading
                              size="xl"
                              color="black"
                              fontWeight="black"
                              letterSpacing="wide"
                            >
                              {tab.content.heading}
                            </Heading>
                            <Text fontSize="lg" color="black" lineHeight="tall">
                              {tab.content.text}
                            </Text>
                            <Button
                              bg="black"
                              color="edgerunners.yellow"
                              size="lg"
                              px={8}
                              py={6}
                              borderRadius="xl"
                              fontWeight="bold"
                              fontSize="lg"
                              _hover={{
                                bg: "gray.800",
                                transform: "translateY(-2px)",
                                boxShadow: "0 10px 25px rgba(0, 0, 0, 0.2)",
                              }}
                            >
                              {tab.content.button}
                            </Button>
                          </VStack>
                        </GridItem>

                        <GridItem>
                          <Box
                            w="100%"
                            h="300px"
                            bg="black"
                            borderRadius="xl"
                            position="relative"
                            overflow="hidden"
                          >
                            <Box
                              position="absolute"
                              inset="0"
                              bg="linear-gradient(45deg, #fbbf24, #00ff88, #ff0080)"
                              opacity="0.3"
                            />
                            <Flex align="center" justify="center" h="100%">
                              <Text
                                fontSize="4xl"
                                fontWeight="bold"
                                color="white"
                              >
                                🛍️
                              </Text>
                            </Flex>
                          </Box>
                        </GridItem>
                      </Grid>
                    </MotionBox>
                  </TabPanel>
                ))}
              </TabPanels>
            </Tabs>
          </Box>
        </VStack>
      </Container>

      {/* Jagged Edge Transition */}
      <Box
        position="absolute"
        bottom="-25px"
        left="0"
        right="0"
        h="50px"
        bg="edgerunners.dark"
        clipPath="polygon(0 0, 10% 20%, 20% 0, 30% 30%, 40% 10%, 50% 40%, 60% 0, 70% 25%, 80% 5%, 90% 35%, 100% 15%, 100% 0)"
      />
    </Box>
  );
};

export default AboutSection;
