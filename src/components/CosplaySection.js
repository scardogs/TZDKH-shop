import {
  Box,
  Container,
  Heading,
  Text,
  Button,
  Flex,
  VStack,
  HStack,
  chakra,
} from "@chakra-ui/react";
import { motion } from "framer-motion";

const MotionBox = chakra(motion.div);

const CosplaySection = () => {
  return (
    <Box bg="edgerunners.dark" py={20} position="relative" overflow="hidden">
      <Container maxW="container.xl" position="relative" zIndex="10">
        <Flex
          direction={{ base: "column", lg: "row" }}
          align="center"
          justify="space-between"
          gap={12}
        >
          {/* Left Side - Content */}
          <VStack align="start" spacing={8} flex="1">
            <MotionBox
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <VStack align="start" spacing={6}>
                <Heading
                  size="3xl"
                  color="white"
                  fontWeight="black"
                  letterSpacing="wider"
                >
                  STREETWEAR VIBE
                </Heading>
                <Box
                  w="100px"
                  h="4px"
                  bg="edgerunners.yellow"
                  borderRadius="full"
                />
                <Text
                  fontSize="xl"
                  color="gray.300"
                  maxW="lg"
                  lineHeight="tall"
                >
                  TZDKH — Built Different. We don&apos;t follow trends. We make
                  statements. From the streets to your story — every fit is made
                  to turn heads. Rep the movement. Live the vibe. TZDKH.
                </Text>
                <Button
                  bg="edgerunners.yellow"
                  color="black"
                  size="lg"
                  px={8}
                  py={6}
                  borderRadius="xl"
                  fontWeight="bold"
                  fontSize="lg"
                  _hover={{
                    bg: "yellow.400",
                    transform: "translateY(-2px)",
                    boxShadow: "0 10px 25px rgba(251, 191, 36, 0.3)",
                  }}
                >
                  REP THE MOVEMENT
                </Button>
              </VStack>
            </MotionBox>
          </VStack>

          {/* Right Side - Character Illustrations */}
          <Box flex="1" position="relative">
            <MotionBox
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <Flex justify="center" align="center" gap={8} flexWrap="wrap">
                {/* Character 1 - Rebecca Style */}
                <VStack spacing={4}>
                  <Box
                    w="120px"
                    h="150px"
                    bg="linear-gradient(45deg, #ff0080, #fbbf24)"
                    borderRadius="xl"
                    display="flex"
                    align="center"
                    justify="center"
                    fontSize="4xl"
                    fontWeight="bold"
                    color="white"
                    transform="rotate(-5deg)"
                    _hover={{
                      transform: "rotate(-5deg) translateY(-10px)",
                      transition: "transform 0.3s ease",
                    }}
                  >
                    🔫
                  </Box>
                  <Text color="white" fontWeight="bold" fontSize="sm">
                    BOLD
                  </Text>
                </VStack>

                {/* Character 2 - David Style */}
                <VStack spacing={4}>
                  <Box
                    w="120px"
                    h="150px"
                    bg="linear-gradient(45deg, #00ff88, #06b6d4)"
                    borderRadius="xl"
                    display="flex"
                    align="center"
                    justify="center"
                    fontSize="4xl"
                    fontWeight="bold"
                    color="white"
                    transform="rotate(3deg)"
                    _hover={{
                      transform: "rotate(3deg) translateY(-10px)",
                      transition: "transform 0.3s ease",
                    }}
                  >
                    ⚡
                  </Box>
                  <Text color="white" fontWeight="bold" fontSize="sm">
                    STREET
                  </Text>
                </VStack>

                {/* Character 3 - Lucy Style */}
                <VStack spacing={4}>
                  <Box
                    w="120px"
                    h="150px"
                    bg="linear-gradient(45deg, #8b5cf6, #ff0080)"
                    borderRadius="xl"
                    display="flex"
                    align="center"
                    justify="center"
                    fontSize="4xl"
                    fontWeight="bold"
                    color="white"
                    transform="rotate(-2deg)"
                    _hover={{
                      transform: "rotate(-2deg) translateY(-10px)",
                      transition: "transform 0.3s ease",
                    }}
                  >
                    🧠
                  </Box>
                  <Text color="white" fontWeight="bold" fontSize="sm">
                    CONFIDENT
                  </Text>
                </VStack>
              </Flex>
            </MotionBox>
          </Box>
        </Flex>
      </Container>

      {/* Background Elements */}
      <Box
        position="absolute"
        top="0"
        right="0"
        w="300px"
        h="200px"
        opacity="0.1"
        bg="linear-gradient(45deg, #fbbf24, #00ff88)"
        clipPath="polygon(100% 0, 100% 100%, 0 80%)"
      />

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

export default CosplaySection;
