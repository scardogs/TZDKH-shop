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
      bg="linear-gradient(90deg,rgba(15, 15, 15, 0.64) 0%, #fbbf24 100%)"
      py={{ base: 4, md: 6 }}
      px={{ base: 4, md: 8 }}
    >
      <Container maxW="container.xl">
        <Flex justify="space-between" align="center">
          {/* Left Side - Logo and Badge */}
          <VStack align="start" spacing={{ base: 1, md: 3 }}>
            <MotionBox
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Heading
                size={{ base: "lg", md: "xl" }}
                color="white"
                fontWeight="black"
                letterSpacing="wider"
                textShadow="2px 2px 0px rgba(0,0,0,0.3)"
              >
                TZDKH
              </Heading>
            </MotionBox>

            <MotionBox
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              display={{ base: "none", sm: "block" }}
            >
              <Badge
                bg="edgerunners.yellow"
                color="black"
                px={{ base: 2, md: 4 }}
                py={{ base: 1, md: 2 }}
                borderRadius="full"
                fontSize={{ base: "xs", md: "sm" }}
                fontWeight="black"
                border="3px solid"
                borderColor="black"
                boxShadow="3px 3px 0px rgba(0,0,0,0.4)"
              >
                WEAR CONFIDENCE. LIVE BOLD.
              </Badge>
            </MotionBox>
          </VStack>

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
          <MotionBox
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            display={{ base: "none", lg: "block" }}
          >
            <Box
              bg="rgba(0,0,0,0.8)"
              border="2px solid"
              borderColor="edgerunners.yellow"
              borderRadius="md"
              px={6}
              py={3}
              clipPath="polygon(5% 0%, 95% 0%, 100% 100%, 0% 100%)"
            >
              <HStack spacing={8}>
                <Button
                  variant="ghost"
                  color="white"
                  fontWeight="bold"
                  fontSize="md"
                  textTransform="uppercase"
                  letterSpacing="wide"
                  _hover={{
                    color: "edgerunners.yellow",
                    transform: "translateY(-2px)",
                  }}
                  position="relative"
                  rightIcon={
                    <Box
                      w="0"
                      h="0"
                      borderLeft="4px solid transparent"
                      borderRight="4px solid transparent"
                      borderTop="6px solid white"
                      ml={1}
                    />
                  }
                  _groupHover={{
                    "& > div:last-child": {
                      borderTopColor: "edgerunners.yellow",
                    },
                  }}
                >
                  SHOP
                </Button>
                <Button
                  variant="ghost"
                  color="white"
                  fontWeight="bold"
                  fontSize="md"
                  textTransform="uppercase"
                  letterSpacing="wide"
                  _hover={{
                    color: "edgerunners.yellow",
                    transform: "translateY(-2px)",
                  }}
                  rightIcon={
                    <Box
                      w="0"
                      h="0"
                      borderLeft="4px solid transparent"
                      borderRight="4px solid transparent"
                      borderTop="6px solid white"
                      ml={1}
                    />
                  }
                >
                  COLLECTIONS
                </Button>
                <Button
                  variant="ghost"
                  color="white"
                  fontWeight="bold"
                  fontSize="md"
                  textTransform="uppercase"
                  letterSpacing="wide"
                  _hover={{
                    color: "edgerunners.yellow",
                    transform: "translateY(-2px)",
                  }}
                  rightIcon={
                    <Box
                      w="0"
                      h="0"
                      borderLeft="4px solid transparent"
                      borderRight="4px solid transparent"
                      borderTop="6px solid white"
                      ml={1}
                    />
                  }
                >
                  COMMUNITY
                </Button>
                <Button
                  variant="ghost"
                  color="white"
                  fontWeight="bold"
                  fontSize="md"
                  textTransform="uppercase"
                  letterSpacing="wide"
                  _hover={{
                    color: "edgerunners.yellow",
                    transform: "translateY(-2px)",
                  }}
                  rightIcon={
                    <Box
                      w="0"
                      h="0"
                      borderLeft="4px solid transparent"
                      borderRight="4px solid transparent"
                      borderTop="6px solid white"
                      ml={1}
                    />
                  }
                >
                  MORE
                </Button>
                <Button
                  variant="ghost"
                  color="white"
                  fontWeight="bold"
                  fontSize="md"
                  textTransform="uppercase"
                  letterSpacing="wide"
                  _hover={{
                    color: "edgerunners.yellow",
                    transform: "translateY(-2px)",
                  }}
                  rightIcon={
                    <Box
                      w="0"
                      h="0"
                      borderLeft="4px solid transparent"
                      borderRight="4px solid transparent"
                      borderTop="6px solid white"
                      ml={1}
                    />
                  }
                >
                  EN
                </Button>
              </HStack>
            </Box>
          </MotionBox>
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
            <VStack align="start" spacing={2}>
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
          </DrawerHeader>

          <DrawerBody pt={8}>
            <VStack spacing={6} align="stretch">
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
                SHOP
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
