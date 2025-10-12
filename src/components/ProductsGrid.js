import {
  Box,
  Container,
  Heading,
  Text,
  Button,
  Grid,
  VStack,
  HStack,
  Badge,
  Select,
  Input,
  InputGroup,
  InputLeftElement,
  Icon,
  chakra,
} from "@chakra-ui/react";
import { motion } from "framer-motion";
import { FaSearch, FaShoppingCart } from "react-icons/fa";
import { useState } from "react";

const MotionBox = chakra(motion.div);

const products = [
  {
    id: 1,
    name: "BOLD STATEMENT TEE",
    category: "T-Shirts",
    price: 899,
    image: "👕",
    badge: "NEW",
    color: "#fbbf24",
  },
  {
    id: 2,
    name: "STREET CONFIDENCE HOODIE",
    category: "Hoodies",
    price: 1899,
    image: "🧥",
    badge: "BESTSELLER",
    color: "#00ff88",
  },
  {
    id: 3,
    name: "URBAN EDGE JACKET",
    category: "Jackets",
    price: 2999,
    image: "🧥",
    badge: "LIMITED",
    color: "#ff0080",
  },
  {
    id: 4,
    name: "MINIMALIST CLEAN TEE",
    category: "T-Shirts",
    price: 799,
    image: "👕",
    badge: null,
    color: "#e2e8f0",
  },
  {
    id: 5,
    name: "CONFIDENCE CREW NECK",
    category: "Sweatshirts",
    price: 1499,
    image: "👔",
    badge: "NEW",
    color: "#fbbf24",
  },
  {
    id: 6,
    name: "BOLD OVERSIZED HOODIE",
    category: "Hoodies",
    price: 2199,
    image: "🧥",
    badge: "TRENDING",
    color: "#8b5cf6",
  },
  {
    id: 7,
    name: "STREET JOGGERS",
    category: "Bottoms",
    price: 1699,
    image: "👖",
    badge: null,
    color: "#00ff88",
  },
  {
    id: 8,
    name: "SIGNATURE CAP",
    category: "Accessories",
    price: 599,
    image: "🧢",
    badge: "NEW",
    color: "#fbbf24",
  },
  {
    id: 9,
    name: "CONFIDENCE BOMBER",
    category: "Jackets",
    price: 3499,
    image: "🧥",
    badge: "EXCLUSIVE",
    color: "#ff0080",
  },
];

const ProductsGrid = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = [
    "All",
    "T-Shirts",
    "Hoodies",
    "Jackets",
    "Sweatshirts",
    "Bottoms",
    "Accessories",
  ];

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesCategory =
      selectedCategory === "All" || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <Box bg="white" py={16}>
      <Container maxW="container.xl">
        <VStack spacing={12} align="stretch">
          {/* Filters Section */}
          <VStack spacing={6} align="stretch">
            <Heading
              size="2xl"
              color="black"
              fontWeight="black"
              letterSpacing="wide"
            >
              BROWSE COLLECTION
            </Heading>

            <HStack
              spacing={4}
              flexWrap={{ base: "wrap", md: "nowrap" }}
              w="100%"
            >
              {/* Search */}
              <InputGroup flex="1" minW={{ base: "100%", md: "300px" }}>
                <InputLeftElement pointerEvents="none">
                  <Icon as={FaSearch} color="gray.400" />
                </InputLeftElement>
                <Input
                  placeholder="Search products..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  bg="white"
                  border="2px solid"
                  borderColor="gray.200"
                  _hover={{ borderColor: "edgerunners.yellow" }}
                  _focus={{
                    borderColor: "edgerunners.yellow",
                    boxShadow: "0 0 0 1px #fbbf24",
                  }}
                />
              </InputGroup>

              {/* Category Filter */}
              <Select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                bg="white"
                border="2px solid"
                borderColor="gray.200"
                minW={{ base: "100%", md: "200px" }}
                _hover={{ borderColor: "edgerunners.yellow" }}
                _focus={{
                  borderColor: "edgerunners.yellow",
                  boxShadow: "0 0 0 1px #fbbf24",
                }}
              >
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </Select>
            </HStack>

            <Text color="gray.600" fontSize="sm">
              Showing {filteredProducts.length} products
            </Text>
          </VStack>

          {/* Products Grid */}
          <Grid
            templateColumns={{
              base: "repeat(1, 1fr)",
              sm: "repeat(2, 1fr)",
              md: "repeat(3, 1fr)",
              lg: "repeat(4, 1fr)",
            }}
            gap={8}
          >
            {filteredProducts.map((product, index) => (
              <MotionBox
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Box
                  position="relative"
                  bg="white"
                  borderRadius="xl"
                  overflow="hidden"
                  border="2px solid"
                  borderColor="gray.200"
                  transition="all 0.3s ease"
                  _hover={{
                    transform: "translateY(-8px)",
                    boxShadow: "0 20px 40px rgba(0,0,0,0.15)",
                    borderColor: "edgerunners.yellow",
                  }}
                >
                  {/* Badge */}
                  {product.badge && (
                    <Badge
                      position="absolute"
                      top={4}
                      right={4}
                      bg="edgerunners.yellow"
                      color="black"
                      fontSize="xs"
                      fontWeight="black"
                      px={3}
                      py={1}
                      borderRadius="full"
                      zIndex="10"
                    >
                      {product.badge}
                    </Badge>
                  )}

                  {/* Product Image Placeholder */}
                  <Box
                    bg={product.color}
                    h="300px"
                    display="flex"
                    alignItems="center"
                    justifyContent="center"
                    fontSize="8xl"
                    position="relative"
                    overflow="hidden"
                  >
                    <Box
                      position="absolute"
                      inset="0"
                      bg="linear-gradient(135deg, rgba(255,255,255,0.1), rgba(0,0,0,0.1))"
                    />
                    <Text position="relative" zIndex="1">
                      {product.image}
                    </Text>
                  </Box>

                  {/* Product Info */}
                  <VStack align="stretch" p={6} spacing={4}>
                    <VStack align="start" spacing={2}>
                      <Text
                        fontSize="xs"
                        color="gray.500"
                        fontWeight="bold"
                        textTransform="uppercase"
                        letterSpacing="wide"
                      >
                        {product.category}
                      </Text>
                      <Heading size="md" color="black" fontWeight="bold">
                        {product.name}
                      </Heading>
                    </VStack>

                    <HStack justify="space-between" align="center">
                      <Text
                        fontSize="2xl"
                        fontWeight="black"
                        color="black"
                        letterSpacing="tight"
                      >
                        ₱{product.price}
                      </Text>
                      <Button
                        bg="edgerunners.yellow"
                        color="black"
                        size="sm"
                        fontWeight="bold"
                        leftIcon={<Icon as={FaShoppingCart} />}
                        _hover={{
                          bg: "yellow.400",
                          transform: "scale(1.05)",
                        }}
                      >
                        ADD
                      </Button>
                    </HStack>
                  </VStack>
                </Box>
              </MotionBox>
            ))}
          </Grid>

          {/* No Results */}
          {filteredProducts.length === 0 && (
            <Box textAlign="center" py={12}>
              <Text fontSize="xl" color="gray.500" fontWeight="bold">
                No products found. Try a different search or category.
              </Text>
            </Box>
          )}
        </VStack>
      </Container>
    </Box>
  );
};

export default ProductsGrid;
