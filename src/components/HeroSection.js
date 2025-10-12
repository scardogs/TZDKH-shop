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
import { motion, useMotionValue } from "framer-motion";
import { FaShoppingCart } from "react-icons/fa";
import Link from "next/link";
import { useState, useRef, useCallback } from "react";

const MotionBox = chakra(motion.div);

const HeroSection = () => {
  const [particles] = useState(() => {
    // Generate particles once on mount
    const newParticles = [];
    for (let i = 0; i < 20; i++) {
      newParticles.push({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 3 + 1,
        opacity: Math.random() * 0.4 + 0.1,
        duration: Math.random() * 10 + 15,
        delay: Math.random() * 5,
      });
    }
    return newParticles;
  });

  const heroRef = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Throttle mouse move for better performance
  const handleMouseMove = useCallback(
    (event) => {
      const rect = heroRef.current?.getBoundingClientRect();
      if (rect) {
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const newX = (event.clientX - centerX) / 20;
        const newY = (event.clientY - centerY) / 20;
        x.set(newX);
        y.set(newY);
      }
    },
    [x, y]
  );

  return (
    <Box
      ref={heroRef}
      position="relative"
      bg="#0a0a0a"
      minH="100vh"
      w="100vw"
      overflow="hidden"
      pt={{ base: "70px", md: "80px" }}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {/* Floating Particles - Optimized */}
      {particles.map((particle) => (
        <Box
          key={particle.id}
          position="absolute"
          left={`${particle.x}%`}
          top={`${particle.y}%`}
          w={`${particle.size}px`}
          h={`${particle.size}px`}
          bg="edgerunners.yellow"
          borderRadius="full"
          opacity={particle.opacity}
          boxShadow="0 0 8px rgba(251, 191, 36, 0.6)"
          zIndex="2"
          animation={`float ${particle.duration}s ease-in-out ${particle.delay}s infinite`}
          sx={{
            "@keyframes float": {
              "0%, 100%": {
                transform: "translateY(0) scale(1)",
                opacity: particle.opacity,
              },
              "50%": {
                transform: "translateY(-100vh) scale(1.2)",
                opacity: particle.opacity * 0.5,
              },
            },
          }}
        />
      ))}

      {/* Animated Gradient Background */}
      <MotionBox
        position="absolute"
        top="0"
        left="0"
        w="100%"
        h="100%"
        bg="linear-gradient(135deg, rgba(10,10,10,0.9), rgba(251,191,36,0.2), rgba(10,10,10,0.8))"
        zIndex="0"
        pointerEvents="none"
        animate={{
          background: [
            "linear-gradient(135deg, rgba(10,10,10,0.9), rgba(251,191,36,0.2), rgba(10,10,10,0.8))",
            "linear-gradient(180deg, rgba(10,10,10,0.85), rgba(251,191,36,0.25), rgba(10,10,10,0.85))",
            "linear-gradient(225deg, rgba(10,10,10,0.9), rgba(251,191,36,0.3), rgba(10,10,10,0.8))",
            "linear-gradient(270deg, rgba(10,10,10,0.85), rgba(251,191,36,0.25), rgba(10,10,10,0.85))",
            "linear-gradient(135deg, rgba(10,10,10,0.9), rgba(251,191,36,0.2), rgba(10,10,10,0.8))",
          ],
        }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Animated Grid Lines */}
      <Box
        position="absolute"
        top="0"
        left="0"
        w="100%"
        h="100%"
        zIndex="3"
        pointerEvents="none"
        opacity={0.1}
      >
        <svg width="100%" height="100%">
          <defs>
            <pattern
              id="grid"
              width="50"
              height="50"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 50 0 L 0 0 0 50"
                fill="none"
                stroke="edgerunners.yellow"
                strokeWidth="1"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </Box>

      {/* Main Content */}
      <Flex
        direction="column"
        align="center"
        justify="center"
        textAlign="center"
        minH="calc(100vh - 100px)"
        px={{ base: 4, lg: 8 }}
        py={{ base: 8, md: 12 }}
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
            NEW COLLECTION 2025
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
            >
              WEAR CONFIDENCE
            </Heading>
            <Heading
              size={{ base: "lg", md: "xl", lg: "2xl" }}
              fontWeight="black"
              color="#fbbf24"
              letterSpacing="wider"
              lineHeight="shorter"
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
              TZDKH is more than a clothing label — it&apos;s a lifestyle built
              on confidence, creativity, and individuality. We design pieces
              that help you express who you are, wherever you go.
            </Text>
          </MotionBox>

          <MotionBox
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <HStack spacing={4} mt={8} flexWrap="wrap" justify="center">
              <Link href="/shop">
                <MotionBox
                  whileHover={{
                    scale: 1.1,
                    rotateY: 10,
                    rotateX: 5,
                  }}
                  whileTap={{ scale: 0.95 }}
                  transition={{
                    type: "spring",
                    stiffness: 300,
                    damping: 20,
                  }}
                >
                  <Button
                    bg="linear-gradient(45deg, #dc2626, #ef4444, #dc2626)"
                    backgroundSize="200% 200%"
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
                    position="relative"
                    overflow="hidden"
                    _before={{
                      content: '""',
                      position: "absolute",
                      top: 0,
                      left: "-100%",
                      width: "100%",
                      height: "100%",
                      background:
                        "linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent)",
                      transition: "left 0.5s",
                    }}
                    _hover={{
                      backgroundPosition: "100% 50%",
                      borderColor: "#dc2626",
                      boxShadow: [
                        "0 15px 35px rgba(220, 38, 38, 0.4)",
                        "0 20px 40px rgba(220, 38, 38, 0.6)",
                        "0 15px 35px rgba(220, 38, 38, 0.4)",
                      ],
                      _before: { left: "100%" },
                    }}
                    animate={{
                      backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                      boxShadow: [
                        "0 10px 25px rgba(220, 38, 38, 0.3)",
                        "0 15px 35px rgba(220, 38, 38, 0.5)",
                        "0 10px 25px rgba(220, 38, 38, 0.3)",
                      ],
                    }}
                    transition={{
                      backgroundPosition: {
                        duration: 3,
                        repeat: Infinity,
                        ease: "linear",
                      },
                      boxShadow: {
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut",
                      },
                    }}
                    leftIcon={
                      <MotionBox
                        animate={{ rotate: [0, 10, -10, 0] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      >
                        <Icon as={FaShoppingCart} />
                      </MotionBox>
                    }
                  >
                    SHOP NOW
                  </Button>
                </MotionBox>
              </Link>
            </HStack>
          </MotionBox>
        </VStack>
      </Flex>

      {/* Animated Jagged Edge Transition */}
      <MotionBox
        position="absolute"
        bottom="0"
        left="0"
        right="0"
        h="50px"
        bg="edgerunners.yellow"
        clipPath="polygon(0 100%, 10% 80%, 20% 100%, 30% 70%, 40% 90%, 50% 60%, 60% 100%, 70% 75%, 80% 95%, 90% 65%, 100% 85%, 100% 100%)"
        zIndex="20"
        animate={{
          clipPath: [
            "polygon(0 100%, 10% 80%, 20% 100%, 30% 70%, 40% 90%, 50% 60%, 60% 100%, 70% 75%, 80% 95%, 90% 65%, 100% 85%, 100% 100%)",
            "polygon(0 100%, 12% 75%, 18% 100%, 32% 65%, 38% 95%, 48% 55%, 62% 100%, 68% 80%, 82% 90%, 88% 60%, 100% 90%, 100% 100%)",
            "polygon(0 100%, 10% 80%, 20% 100%, 30% 70%, 40% 90%, 50% 60%, 60% 100%, 70% 75%, 80% 95%, 90% 65%, 100% 85%, 100% 100%)",
          ],
          boxShadow: [
            "0 -5px 15px rgba(251, 191, 36, 0.3)",
            "0 -8px 25px rgba(251, 191, 36, 0.5)",
            "0 -5px 15px rgba(251, 191, 36, 0.3)",
          ],
        }}
        transition={{
          clipPath: { duration: 4, repeat: Infinity, ease: "easeInOut" },
          boxShadow: { duration: 2, repeat: Infinity, ease: "easeInOut" },
        }}
      />
    </Box>
  );
};

export default HeroSection;
