import {
  Container,
  Heading,
  Text,
  Button,
  Grid,
  GridItem,
  Box,
  Flex,
  VStack,
  HStack,
  Icon,
  chakra,
} from "@chakra-ui/react";
import { motion } from "framer-motion";
import { FaEye } from "react-icons/fa";

const MotionBox = chakra(motion.div);

const Hero = () => {
  return (
    <Container maxW="container.xl" py={20}>
      <Grid
        templateColumns={{ base: "1fr", lg: "1fr 1fr" }}
        gap={12}
        align="center"
      >
        <GridItem>
          <VStack align="start" spacing={8}>
            <MotionBox
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <Heading
                size="4xl"
                fontWeight="black"
                lineHeight="shorter"
                bgGradient="linear(to-r, cyan.400, green.400, purple.400)"
                bgClip="text"
              >
                THE CYBERPUNK
                <br />
                <Text as="span" color="white">
                  REVOLUTION
                </Text>
                <br />
                <Text as="span" color="cyan.400">
                  STARTS HERE
                </Text>
              </Heading>
            </MotionBox>

            <MotionBox
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <Text fontSize="xl" color="gray.300" maxW="md">
                Discover the future of fashion. Urban explorers unite in our
                collection of cutting-edge cyberpunk apparel and accessories.
              </Text>
            </MotionBox>

            <MotionBox
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <HStack spacing={4}>
                <Button variant="cyberpunk" size="lg">
                  Explore Collection
                </Button>
                <Button variant="neon" size="lg">
                  <Icon as={FaEye} mr={2} />
                  Watch Demo
                </Button>
              </HStack>
            </MotionBox>
          </VStack>
        </GridItem>

        <GridItem>
          <MotionBox
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
            position="relative"
          >
            <Box
              position="relative"
              w="100%"
              h="500px"
              bg="linear-gradient(135deg, rgba(6, 182, 212, 0.1), rgba(0, 255, 136, 0.1))"
              borderRadius="xl"
              border="2px solid"
              borderColor="cyan.500"
              overflow="hidden"
            >
              <Box
                position="absolute"
                inset="0"
                bg="url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj48Y2lyY2xlIGN4PSIyMCIgY3k9IjIwIiByPSIyIiBmaWxsPSIjMDBmZjg4IiBvcGFjaXR5PSIwLjMiLz48Y2lyY2xlIGN4PSI4MCIgY3k9IjQwIiByPSIxLjUiIGZpbGw9IiMwNmI2ZDQiIG9wYWNpdHk9IjAuNCIvPjxjaXJjbGUgY3g9IjYwIiBjeT0iODAiIHI9IjEiIGZpbGw9IiNmZjAwODAiIG9wYWNpdHk9IjAuMyIvPjwvc3ZnPg==')"
              />
              <Flex align="center" justify="center" h="100%">
                <Text fontSize="6xl" fontWeight="bold" color="cyan.400">
                  🚀
                </Text>
              </Flex>
            </Box>
          </MotionBox>
        </GridItem>
      </Grid>
    </Container>
  );
};

export default Hero;
