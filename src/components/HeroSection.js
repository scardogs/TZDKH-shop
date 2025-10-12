import {
  Box,
  Heading,
  Text,
  Button,
  Flex,
  VStack,
  HStack,
  Badge,
  Icon,
  chakra,
} from "@chakra-ui/react";
import { motion } from "framer-motion";
import { FaShoppingCart } from "react-icons/fa";

const MotionBox = chakra(motion.div);

const HeroSection = () => {
  return (
    <Box
      position="relative"
      bg="#0a0a0a"
      minH="100vh"
      w="100vw"
      overflow="hidden"
    >
      <Box
        position="absolute"
        top="50px"
        right="100px"
        w="200px"
        h="150px"
        opacity="0.2"
        bg="linear-gradient(135deg, #8b5cf6,rgb(30, 30, 31))"
        clipPath="polygon(20% 0%, 80% 0%, 100% 50%, 80% 100%, 20% 100%, 0% 50%)"
      />

      {/* Main Content */}
      <Flex
        direction="column"
        align="center"
        justify="center"
        textAlign="center"
        h="100vh"
        px={{ base: 4, lg: 8 }}
        zIndex="10"
        position="relative"
      >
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
            mb={6}
          >
            WEAR CONFIDENCE. LIVE BOLD.
          </Badge>
        </MotionBox>

        <VStack spacing={4}>
          <MotionBox
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Heading
              size={{ base: "2xl", md: "3xl", lg: "4xl" }}
              fontWeight="black"
              color="white"
              letterSpacing="wider"
              lineHeight="shorter"
              textShadow="0 0 20px rgba(255,255,255,0.5)"
            >
              TZDKH
            </Heading>
          </MotionBox>

          <MotionBox
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <Heading
              size={{ base: "xl", md: "2xl", lg: "3xl" }}
              fontWeight="black"
              color="#ecf542"
              letterSpacing="wider"
              lineHeight="shorter"
              textShadow="0 0 20px rgba(17, 17, 17, 0.8)"
            >
              WEAR CONFIDENCE
            </Heading>
            <Heading
              size={{ base: "lg", md: "xl", lg: "2xl" }}
              fontWeight="black"
              color="#fbbf24"
              letterSpacing="wider"
              lineHeight="shorter"
              textShadow="0 0 20px rgba(251,191,36,0.8)"
            >
              LIVE BOLD
            </Heading>
          </MotionBox>

          <MotionBox
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <Text
              fontSize={{ base: "md", md: "lg", lg: "xl" }}
              color="#e2e8f0"
              maxW={{ base: "90%", md: "600px" }}
              lineHeight="tall"
              mt={4}
              px={{ base: 4, md: 0 }}
            >
              TZDKH is more than a clothing label — it's a lifestyle built on
              confidence, creativity, and individuality. We design pieces that
              help you express who you are, wherever you go.
            </Text>
          </MotionBox>

          <MotionBox
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <HStack spacing={4} mt={8} flexWrap="wrap" justify="center">
              <Button
                bg="#dc2626"
                color="white"
                size={{ base: "md", md: "lg" }}
                px={{ base: 6, md: 10 }}
                py={{ base: 5, md: 6 }}
                borderRadius="xl"
                fontWeight="bold"
                fontSize={{ base: "md", md: "lg" }}
                textTransform="uppercase"
                letterSpacing="wide"
                border="2px solid"
                borderColor="#b91c1c"
                _hover={{
                  bg: "#b91c1c",
                  transform: "translateY(-3px)",
                  boxShadow: "0 15px 35px rgba(220, 38, 38, 0.4)",
                  borderColor: "#dc2626",
                }}
                leftIcon={<Icon as={FaShoppingCart} />}
              >
                SHOP NOW
              </Button>
            </HStack>
          </MotionBox>
        </VStack>
      </Flex>

      {/* Jagged Edge Transition */}
      <Box
        position="absolute"
        bottom="0"
        left="0"
        right="0"
        h="50px"
        bg="edgerunners.yellow"
        clipPath="polygon(0 100%, 10% 80%, 20% 100%, 30% 70%, 40% 90%, 50% 60%, 60% 100%, 70% 75%, 80% 95%, 90% 65%, 100% 85%, 100% 100%)"
      />
    </Box>
  );
};

export default HeroSection;
