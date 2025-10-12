import {
  Box,
  Container,
  Heading,
  Text,
  Button,
  Tabs,
  TabList,
  TabPanels,
  Tab,
  TabPanel,
  Grid,
  GridItem,
  VStack,
  HStack,
  Icon,
  chakra,
} from "@chakra-ui/react";
import { motion } from "framer-motion";
import { FaPlay, FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { useState } from "react";

const MotionBox = chakra(motion.div);

const MediaSection = () => {
  const [activeCategory, setActiveCategory] = useState(0);
  const [activeType, setActiveType] = useState(0);

  const categories = [
    { name: "STREETWEAR", id: "streetwear" },
    { name: "COLLECTIONS", id: "collections" },
    { name: "LIFESTYLE", id: "lifestyle" },
    { name: "NEW ARRIVALS", id: "new-arrivals" },
    { name: "LOOKBOOKS", id: "lookbooks" },
    { name: "COMMUNITY", id: "community" },
  ];

  const mediaTypes = [
    { name: "LOOKBOOKS", id: "lookbooks" },
    { name: "CAMPAIGNS", id: "campaigns" },
    { name: "BEHIND SCENES", id: "behind-scenes" },
  ];

  const videos = [
    {
      id: 1,
      title: "TZDKH STREETWEAR SHOWCASE",
      thumbnail: "🎭",
      duration: "3:45",
    },
    {
      id: 2,
      title: "CONFIDENCE COLLECTION TRAILER",
      thumbnail: "🚀",
      duration: "2:30",
    },
    {
      id: 3,
      title: "STREET STYLE STATEMENT",
      thumbnail: "🌃",
      duration: "4:15",
    },
    {
      id: 4,
      title: "STATEMENT ACCESSORIES",
      thumbnail: "⚡",
      duration: "3:20",
    },
  ];

  return (
    <Box bg="edgerunners.dark" py={20} position="relative" overflow="hidden">
      <Container maxW="container.xl" position="relative" zIndex="10">
        <VStack spacing={12} align="start">
          {/* Section Header */}
          <MotionBox
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <Heading
              size="3xl"
              color="white"
              fontWeight="black"
              letterSpacing="wider"
            >
              MEDIA
            </Heading>
          </MotionBox>

          {/* Category Tabs */}
          <Box w="100%">
            <Tabs
              index={activeCategory}
              onChange={setActiveCategory}
              variant="unstyled"
              colorScheme="yellow"
            >
              <TabList
                flexWrap="wrap"
                gap={4}
                borderBottom="2px solid"
                borderColor="edgerunners.yellow"
                pb={4}
              >
                {categories.map((category, index) => (
                  <Tab
                    key={index}
                    fontWeight="bold"
                    fontSize="lg"
                    color="white"
                    _selected={{
                      color: "edgerunners.yellow",
                      borderBottom: "4px solid",
                      borderColor: "edgerunners.yellow",
                    }}
                    _hover={{
                      color: "edgerunners.yellow",
                    }}
                    px={6}
                    py={3}
                  >
                    {category.name}
                  </Tab>
                ))}
              </TabList>

              <Box mt={8}>
                {/* Media Type Tabs */}
                <Tabs
                  index={activeType}
                  onChange={setActiveType}
                  variant="unstyled"
                  colorScheme="yellow"
                >
                  <TabList gap={4} mb={8}>
                    {mediaTypes.map((type, index) => (
                      <Tab
                        key={index}
                        fontWeight="bold"
                        fontSize="md"
                        color="gray.300"
                        _selected={{
                          color: "edgerunners.yellow",
                          borderBottom: "2px solid",
                          borderColor: "edgerunners.yellow",
                        }}
                        _hover={{
                          color: "edgerunners.yellow",
                        }}
                        px={4}
                        py={2}
                      >
                        {type.name}
                      </Tab>
                    ))}
                  </TabList>

                  <TabPanels>
                    <TabPanel p={0}>
                      {/* Video Carousel */}
                      <Box position="relative">
                        <Grid
                          templateColumns={{
                            base: "1fr",
                            md: "repeat(2, 1fr)",
                            lg: "repeat(4, 1fr)",
                          }}
                          gap={6}
                        >
                          {videos.map((video, index) => (
                            <GridItem key={video.id}>
                              <MotionBox
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{
                                  duration: 0.5,
                                  delay: index * 0.1,
                                }}
                              >
                                <Box
                                  position="relative"
                                  bg="gray.800"
                                  borderRadius="xl"
                                  overflow="hidden"
                                  cursor="pointer"
                                  _hover={{
                                    transform: "translateY(-5px)",
                                    transition: "transform 0.3s ease",
                                  }}
                                >
                                  {/* Video Thumbnail */}
                                  <Box
                                    h="200px"
                                    bg="linear-gradient(45deg, #fbbf24, #00ff88, #ff0080)"
                                    display="flex"
                                    align="center"
                                    justify="center"
                                    position="relative"
                                  >
                                    <Text
                                      fontSize="4xl"
                                      fontWeight="bold"
                                      color="white"
                                    >
                                      {video.thumbnail}
                                    </Text>

                                    {/* Play Button */}
                                    <Box
                                      position="absolute"
                                      top="50%"
                                      left="50%"
                                      transform="translate(-50%, -50%)"
                                      bg="rgba(0, 0, 0, 0.7)"
                                      borderRadius="full"
                                      p={3}
                                      _hover={{
                                        bg: "rgba(0, 0, 0, 0.9)",
                                        transform:
                                          "translate(-50%, -50%) scale(1.1)",
                                      }}
                                    >
                                      <Icon
                                        as={FaPlay}
                                        color="white"
                                        boxSize={6}
                                      />
                                    </Box>

                                    {/* Duration Badge */}
                                    <Box
                                      position="absolute"
                                      bottom={2}
                                      right={2}
                                      bg="black"
                                      color="white"
                                      px={2}
                                      py={1}
                                      borderRadius="md"
                                      fontSize="sm"
                                      fontWeight="bold"
                                    >
                                      {video.duration}
                                    </Box>
                                  </Box>

                                  {/* Video Title */}
                                  <Box p={4}>
                                    <Text
                                      color="white"
                                      fontWeight="bold"
                                      fontSize="md"
                                      lineHeight="short"
                                    >
                                      {video.title}
                                    </Text>
                                  </Box>
                                </Box>
                              </MotionBox>
                            </GridItem>
                          ))}
                        </Grid>

                        {/* Carousel Navigation */}
                        <HStack justify="center" mt={8} spacing={4}>
                          <Button
                            variant="ghost"
                            color="edgerunners.yellow"
                            size="lg"
                            borderRadius="full"
                            _hover={{
                              bg: "rgba(251, 191, 36, 0.1)",
                            }}
                          >
                            <Icon as={FaChevronLeft} />
                          </Button>
                          <Button
                            variant="ghost"
                            color="edgerunners.yellow"
                            size="lg"
                            borderRadius="full"
                            _hover={{
                              bg: "rgba(251, 191, 36, 0.1)",
                            }}
                          >
                            <Icon as={FaChevronRight} />
                          </Button>
                        </HStack>
                      </Box>
                    </TabPanel>

                    <TabPanel p={0}>
                      <Text color="gray.300" textAlign="center" py={20}>
                        Wallpapers coming soon...
                      </Text>
                    </TabPanel>

                    <TabPanel p={0}>
                      <Text color="gray.300" textAlign="center" py={20}>
                        Screenshots coming soon...
                      </Text>
                    </TabPanel>
                  </TabPanels>
                </Tabs>
              </Box>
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
        bg="edgerunners.yellow"
        clipPath="polygon(0 100%, 10% 80%, 20% 100%, 30% 70%, 40% 90%, 50% 60%, 60% 100%, 70% 75%, 80% 95%, 90% 65%, 100% 85%, 100% 100%)"
      />
    </Box>
  );
};

export default MediaSection;
