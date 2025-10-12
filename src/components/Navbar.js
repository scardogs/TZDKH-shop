import {
  Box,
  Container,
  Heading,
  Button,
  Flex,
  HStack,
  Icon,
} from "@chakra-ui/react";
import { FaShoppingCart } from "react-icons/fa";

const Navbar = () => {
  return (
    <Box
      position="sticky"
      top="0"
      zIndex="1000"
      bg="rgba(15, 23, 42, 0.9)"
      backdropFilter="blur(10px)"
      borderBottom="1px solid"
      borderColor="cyan.500"
    >
      <Container maxW="container.xl">
        <Flex justify="space-between" align="center" py={4}>
          <Heading
            size="xl"
            bgGradient="linear(to-r, cyan.400, green.400)"
            bgClip="text"
            fontWeight="black"
            letterSpacing="wider"
          >
            TZUKH ILOILO
          </Heading>
          <HStack spacing={8}>
            <Button
              variant="ghost"
              color="white"
              _hover={{ color: "cyan.400" }}
            >
              Shop
            </Button>
            <Button
              variant="ghost"
              color="white"
              _hover={{ color: "cyan.400" }}
            >
              Collections
            </Button>
            <Button
              variant="ghost"
              color="white"
              _hover={{ color: "cyan.400" }}
            >
              About
            </Button>
            <Button variant="cyberpunk" size="sm">
              <Icon as={FaShoppingCart} mr={2} />
              Cart (0)
            </Button>
          </HStack>
        </Flex>
      </Container>
    </Box>
  );
};

export default Navbar;
