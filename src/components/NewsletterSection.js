import {
  Box,
  Container,
  Heading,
  Text,
  Button,
  Input,
  VStack,
  HStack,
  Checkbox,
  chakra,
} from "@chakra-ui/react";
import { motion } from "framer-motion";
import { FaArrowRight } from "react-icons/fa";
import { useState } from "react";

const MotionBox = chakra(motion.div);

const NewsletterSection = () => {
  const [email, setEmail] = useState("");
  const [isChecked, setIsChecked] = useState(false);

  return (
    <Box bg="edgerunners.yellow" py={20} position="relative">
      <Container maxW="container.lg">
        <MotionBox
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <VStack spacing={8} align="start">
            {/* Section Header */}
            <VStack align="start" spacing={4}>
              <Heading
                size="2xl"
                color="black"
                fontWeight="black"
                letterSpacing="wide"
                textAlign="left"
              >
                JOIN THE TZDKH MOVEMENT:
              </Heading>
            </VStack>

            {/* Newsletter Form */}
            <VStack spacing={6} align="stretch" w="100%" maxW="600px">
              {/* Email Input */}
              <HStack spacing={4} align="stretch">
                <Input
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  bg="white"
                  color="black"
                  border="2px solid"
                  borderColor="black"
                  borderRadius="xl"
                  px={6}
                  py={4}
                  fontSize="lg"
                  fontWeight="medium"
                  _placeholder={{
                    color: "gray.500",
                  }}
                  _focus={{
                    borderColor: "black",
                    boxShadow: "0 0 0 1px black",
                  }}
                  _hover={{
                    borderColor: "gray.700",
                  }}
                />
                <Button
                  bg="black"
                  color="edgerunners.yellow"
                  size="lg"
                  px={8}
                  py={4}
                  borderRadius="xl"
                  fontWeight="bold"
                  fontSize="lg"
                  _hover={{
                    bg: "gray.800",
                    transform: "translateY(-2px)",
                    boxShadow: "0 10px 25px rgba(0, 0, 0, 0.2)",
                  }}
                  rightIcon={<FaArrowRight />}
                >
                  SUBSCRIBE
                </Button>
              </HStack>

              {/* Checkbox */}
              <Checkbox
                isChecked={isChecked}
                onChange={(e) => setIsChecked(e.target.checked)}
                colorScheme="black"
                size="lg"
              >
                <Text color="black" fontSize="sm" lineHeight="short">
                  I would like to receive news, special offers and other
                  information from TZDKH and I am 16 years old or older.
                </Text>
              </Checkbox>

              {/* Legal Text */}
              <VStack align="start" spacing={2}>
                <Text color="black" fontSize="xs" lineHeight="short">
                  TZDKH is responsible for your personal data. By subscribing to
                  our newsletter, you agree to our{" "}
                  <Text as="span" textDecoration="underline" cursor="pointer">
                    Privacy Policy
                  </Text>{" "}
                  and{" "}
                  <Text as="span" textDecoration="underline" cursor="pointer">
                    Terms of Service
                  </Text>
                  .
                </Text>
              </VStack>
            </VStack>
          </VStack>
        </MotionBox>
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

export default NewsletterSection;
