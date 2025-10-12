import {
  Box,
  Container,
  Heading,
  Button,
  Flex,
  HStack,
  Badge,
  VStack,
  IconButton,
  Drawer,
  DrawerBody,
  DrawerHeader,
  DrawerOverlay,
  DrawerContent,
  DrawerCloseButton,
  useDisclosure,
  chakra,
} from "@chakra-ui/react";
import { motion } from "framer-motion";
import { FaBars } from "react-icons/fa";
import Link from "next/link";

const MotionBox = chakra(motion.div);

const Header = () => {
  const { isOpen, onOpen, onClose } = useDisclosure();

  return (
    <Box
      position="fixed"
      top="0"
      left="0"
      right="0"
      zIndex="1000"
      bg="rgba(10, 10, 10, 0.95)"
      backdropFilter="blur(10px)"
      borderBottom="1px solid"
      borderColor="rgba(251, 191, 36, 0.3)"
      py={{ base: 2, md: 3 }}
      px={{ base: 4, md: 8 }}
      boxShadow="0 4px 30px rgba(0, 0, 0, 0.5)"
    >
      <Container maxW="container.xl">
        <Flex justify="space-between" align="center">
          {/* Left Side - Logo */}
          <Link href="/">
            <Flex
              align="center"
              gap={3}
              cursor="pointer"
              _hover={{ opacity: 0.8 }}
              transition="opacity 0.3s ease"
            >
              <Box
                w={{ base: "8px", md: "10px" }}
                h={{ base: "8px", md: "10px" }}
                bg="edgerunners.yellow"
                borderRadius="full"
                boxShadow="0 0 20px rgba(251, 191, 36, 0.8)"
                animation="pulse 2s infinite"
                sx={{
                  "@keyframes pulse": {
                    "0%, 100%": { opacity: 1 },
                    "50%": { opacity: 0.5 },
                  },
                }}
              />
              <Heading
                size={{ base: "md", md: "lg" }}
                color="white"
                fontWeight="black"
                letterSpacing="widest"
                textShadow="0 0 10px rgba(251, 191, 36, 0.3)"
              >
                TZDKH
              </Heading>
              <Badge
                bg="transparent"
                color="edgerunners.yellow"
                px={2}
                py={1}
                borderRadius="md"
                fontSize="xs"
                fontWeight="bold"
                border="1px solid"
                borderColor="edgerunners.yellow"
                display={{ base: "none", md: "block" }}
              >
                SHOP
              </Badge>
            </Flex>
          </Link>

          {/* Mobile Menu Button */}
          <IconButton
            display={{ base: "flex", lg: "none" }}
            icon={<FaBars />}
            onClick={onOpen}
            bg="edgerunners.yellow"
            color="black"
            aria-label="Open menu"
            size="lg"
            _hover={{
              bg: "yellow.400",
              transform: "scale(1.1)",
            }}
          />

          {/* Desktop Navigation */}
          <HStack spacing={1} display={{ base: "none", lg: "flex" }}>
            <HStack spacing={1}>
              <Link href="/shop">
                <Button
                  variant="ghost"
                  color="gray.300"
                  fontWeight="semibold"
                  fontSize="sm"
                  size="sm"
                  px={4}
                  textTransform="uppercase"
                  letterSpacing="wider"
                  position="relative"
                  _hover={{
                    color: "edgerunners.yellow",
                    bg: "rgba(251, 191, 36, 0.1)",
                  }}
                  _after={{
                    content: '""',
                    position: "absolute",
                    bottom: 0,
                    left: "50%",
                    transform: "translateX(-50%)",
                    width: 0,
                    height: "2px",
                    bg: "edgerunners.yellow",
                    transition: "width 0.3s ease",
                  }}
                  sx={{
                    "&:hover::after": {
                      width: "80%",
                    },
                  }}
                >
                  SHOP
                </Button>
              </Link>
              <Button
                variant="ghost"
                color="gray.300"
                fontWeight="semibold"
                fontSize="sm"
                size="sm"
                px={4}
                textTransform="uppercase"
                letterSpacing="wider"
                position="relative"
                _hover={{
                  color: "edgerunners.yellow",
                  bg: "rgba(251, 191, 36, 0.1)",
                }}
                _after={{
                  content: '""',
                  position: "absolute",
                  bottom: 0,
                  left: "50%",
                  transform: "translateX(-50%)",
                  width: 0,
                  height: "2px",
                  bg: "edgerunners.yellow",
                  transition: "width 0.3s ease",
                }}
                sx={{
                  "&:hover::after": {
                    width: "80%",
                  },
                }}
              >
                COLLECTIONS
              </Button>
              <Button
                variant="ghost"
                color="gray.300"
                fontWeight="semibold"
                fontSize="sm"
                size="sm"
                px={4}
                textTransform="uppercase"
                letterSpacing="wider"
                position="relative"
                _hover={{
                  color: "edgerunners.yellow",
                  bg: "rgba(251, 191, 36, 0.1)",
                }}
                _after={{
                  content: '""',
                  position: "absolute",
                  bottom: 0,
                  left: "50%",
                  transform: "translateX(-50%)",
                  width: 0,
                  height: "2px",
                  bg: "edgerunners.yellow",
                  transition: "width 0.3s ease",
                }}
                sx={{
                  "&:hover::after": {
                    width: "80%",
                  },
                }}
              >
                ABOUT
              </Button>
            </HStack>

            {/* CTA Button */}
            <Button
              bg="edgerunners.yellow"
              color="black"
              size="sm"
              px={6}
              fontWeight="bold"
              fontSize="xs"
              textTransform="uppercase"
              letterSpacing="wider"
              borderRadius="full"
              ml={4}
              _hover={{
                bg: "yellow.400",
                boxShadow: "0 0 20px rgba(251, 191, 36, 0.6)",
                transform: "scale(1.05)",
              }}
              transition="all 0.3s ease"
            >
              CART (0)
            </Button>
          </HStack>
        </Flex>
      </Container>

      {/* Mobile Drawer Menu */}
      <Drawer isOpen={isOpen} placement="right" onClose={onClose} size="full">
        <DrawerOverlay />
        <DrawerContent bg="edgerunners.dark">
          <DrawerCloseButton color="edgerunners.yellow" size="lg" />
          <DrawerHeader
            borderBottomWidth="2px"
            borderColor="edgerunners.yellow"
            color="white"
          >
            <Link href="/">
              <VStack
                align="start"
                spacing={2}
                cursor="pointer"
                _hover={{ opacity: 0.8 }}
                transition="opacity 0.3s ease"
              >
                <Heading size="xl" color="white">
                  TZDKH
                </Heading>
                <Badge
                  bg="edgerunners.yellow"
                  color="black"
                  px={3}
                  py={1}
                  borderRadius="full"
                  fontSize="xs"
                  fontWeight="black"
                >
                  WEAR CONFIDENCE. LIVE BOLD.
                </Badge>
              </VStack>
            </Link>
          </DrawerHeader>

          <DrawerBody pt={8}>
            <VStack spacing={6} align="stretch">
              <Link href="/shop">
                <Button
                  variant="ghost"
                  color="white"
                  fontWeight="bold"
                  fontSize="xl"
                  textTransform="uppercase"
                  letterSpacing="wide"
                  justifyContent="flex-start"
                  py={6}
                  w="full"
                  _hover={{
                    color: "edgerunners.yellow",
                    bg: "rgba(251, 191, 36, 0.1)",
                  }}
                  onClick={onClose}
                >
                  SHOP
                </Button>
              </Link>
              <Button
                variant="ghost"
                color="white"
                fontWeight="bold"
                fontSize="xl"
                textTransform="uppercase"
                letterSpacing="wide"
                justifyContent="flex-start"
                py={6}
                _hover={{
                  color: "edgerunners.yellow",
                  bg: "rgba(251, 191, 36, 0.1)",
                }}
                onClick={onClose}
              >
                COLLECTIONS
              </Button>
              <Button
                variant="ghost"
                color="white"
                fontWeight="bold"
                fontSize="xl"
                textTransform="uppercase"
                letterSpacing="wide"
                justifyContent="flex-start"
                py={6}
                _hover={{
                  color: "edgerunners.yellow",
                  bg: "rgba(251, 191, 36, 0.1)",
                }}
                onClick={onClose}
              >
                COMMUNITY
              </Button>
              <Button
                variant="ghost"
                color="white"
                fontWeight="bold"
                fontSize="xl"
                textTransform="uppercase"
                letterSpacing="wide"
                justifyContent="flex-start"
                py={6}
                _hover={{
                  color: "edgerunners.yellow",
                  bg: "rgba(251, 191, 36, 0.1)",
                }}
                onClick={onClose}
              >
                MORE
              </Button>
              <Button
                variant="ghost"
                color="white"
                fontWeight="bold"
                fontSize="xl"
                textTransform="uppercase"
                letterSpacing="wide"
                justifyContent="flex-start"
                py={6}
                _hover={{
                  color: "edgerunners.yellow",
                  bg: "rgba(251, 191, 36, 0.1)",
                }}
                onClick={onClose}
              >
                EN
              </Button>

              {/* CTA Button in Mobile Menu */}
              <Box pt={8}>
                <Button
                  bg="edgerunners.yellow"
                  color="black"
                  size="lg"
                  w="full"
                  py={6}
                  fontSize="xl"
                  fontWeight="black"
                  textTransform="uppercase"
                  letterSpacing="wide"
                  _hover={{
                    bg: "yellow.400",
                    transform: "translateY(-2px)",
                    boxShadow: "0 10px 25px rgba(251, 191, 36, 0.3)",
                  }}
                  onClick={onClose}
                >
                  SHOP NOW
                </Button>
              </Box>
            </VStack>
          </DrawerBody>
        </DrawerContent>
      </Drawer>
    </Box>
  );
};

export default Header;
