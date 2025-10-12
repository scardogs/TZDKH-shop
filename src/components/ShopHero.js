import {
  Box,
  Container,
  Heading,
  Text,
  Flex,
  VStack,
  Badge,
  chakra,
} from "@chakra-ui/react";
import { motion } from "framer-motion";

const MotionBox = chakra(motion.div);

const ShopHero = () => {
  return (
    <Box
      position="relative"
      bg="edgerunners.dark"
      minH="60vh"
      w="100vw"
      overflow="hidden"
      pt={{ base: "70px", md: "80px" }}
      mb={12}
    >
      {/* Animated Background Pattern */}
      <Box
        position="absolute"
        top="0"
        left="0"
        right="0"
        bottom="0"
        opacity="0.1"
        bgImage="repeating-linear-gradient(45deg, transparent, transparent 35px, #fbbf24 35px, #fbbf24 70px)"
      />

      {/* Content */}
      <Flex
        direction="column"
        align="center"
        justify="center"
        textAlign="center"
        minH="60vh"
        px={{ base: 4, lg: 8 }}
        py={{ base: 8, md: 12 }}
        zIndex="10"
        position="relative"
      >
        <Container maxW="container.xl">
          <VStack spacing={6}>
            <MotionBox
              initial={{ opacity: 0, y: -30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <Badge
                bg="edgerunners.yellow"
                color="black"
                px={{ base: 3, md: 4 }}
                py={{ base: 1, md: 2 }}
                borderRadius="full"
                fontSize={{ base: "xs", md: "sm" }}
                fontWeight="bold"
                mb={4}
              >
                LATEST COLLECTION
              </Badge>
            </MotionBox>

            <MotionBox
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <Heading
                size={{ base: "3xl", md: "4xl" }}
                fontWeight="black"
                color="white"
                letterSpacing="wider"
                lineHeight="shorter"
                textShadow="0 0 20px rgba(255,255,255,0.3)"
              >
                TZDKH SHOP
              </Heading>
            </MotionBox>

            <MotionBox
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <Text
                fontSize={{ base: "lg", md: "xl" }}
                color="#e2e8f0"
                maxW={{ base: "90%", md: "600px" }}
                lineHeight="tall"
              >
                Style that speaks for itself. Every piece here is crafted to
                match your energy — bold, clean, and confident.
              </Text>
            </MotionBox>
          </VStack>
        </Container>
      </Flex>

      {/* Jagged Edge Transition */}
      <Box
        position="absolute"
        bottom="0"
        left="0"
        right="0"
        h="50px"
        bg="white"
        clipPath="polygon(0 100%, 10% 60%, 20% 80%, 30% 50%, 40% 70%, 50% 40%, 60% 80%, 70% 55%, 80% 75%, 90% 45%, 100% 65%, 100% 100%)"
        zIndex="20"
      />
    </Box>
  );
};

export default ShopHero;
