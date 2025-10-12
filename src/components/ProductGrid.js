import {
  Container,
  Heading,
  Text,
  Button,
  Grid,
  GridItem,
  VStack,
  chakra,
} from "@chakra-ui/react";
import { motion } from "framer-motion";
import ProductCard from "./ProductCard";

const MotionBox = chakra(motion.div);

// Sample product data inspired by the cyberpunk aesthetic
const products = [
  {
    id: 1,
    name: "Neon Cyber Jacket",
    price: 299,
    originalPrice: 399,
    image:
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=400&fit=crop",
    category: "Outerwear",
    rating: 4.8,
    badge: "Limited",
    description: "High-tech jacket with LED accents and urban durability",
  },
  {
    id: 2,
    name: "Digital Skull Tee",
    price: 79,
    originalPrice: 99,
    image:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop",
    category: "T-Shirts",
    rating: 4.9,
    badge: "Popular",
    description: "Graphic tee featuring cyberpunk skull design",
  },
  {
    id: 3,
    name: "Tech Cargo Pants",
    price: 149,
    originalPrice: 179,
    image:
      "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=400&h=400&fit=crop",
    category: "Pants",
    rating: 4.7,
    badge: "New",
    description: "Multi-pocket tactical pants with urban styling",
  },
  {
    id: 4,
    name: "Neon Sneakers",
    price: 199,
    originalPrice: 249,
    image:
      "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400&h=400&fit=crop",
    category: "Footwear",
    rating: 4.6,
    badge: "Sale",
    description: "Light-up sneakers with futuristic design",
  },
  {
    id: 5,
    name: "Cyber Backpack",
    price: 129,
    originalPrice: 159,
    image:
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop",
    category: "Accessories",
    rating: 4.8,
    badge: "Essential",
    description: "Multi-compartment backpack with tech integration",
  },
  {
    id: 6,
    name: "Holographic Glasses",
    price: 89,
    originalPrice: 119,
    image:
      "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=400&h=400&fit=crop",
    category: "Accessories",
    rating: 4.5,
    badge: "Tech",
    description: "Smart glasses with AR capabilities",
  },
];

const ProductGrid = () => {
  return (
    <Container maxW="container.xl" py={20}>
      <VStack spacing={12}>
        <MotionBox
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          textAlign="center"
        >
          <Heading
            size="2xl"
            mb={4}
            bgGradient="linear(to-r, cyan.400, green.400)"
            bgClip="text"
          >
            FEATURED COLLECTION
          </Heading>
          <Text fontSize="lg" color="gray.300" maxW="2xl">
            Handpicked cyberpunk essentials for the modern urban explorer
          </Text>
        </MotionBox>

        <Grid
          templateColumns={{
            base: "1fr",
            md: "repeat(2, 1fr)",
            lg: "repeat(3, 1fr)",
          }}
          gap={8}
        >
          {products.map((product, index) => (
            <GridItem key={product.id}>
              <ProductCard product={product} index={index} />
            </GridItem>
          ))}
        </Grid>

        <MotionBox
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <Button variant="neon" size="lg">
            View All Products
          </Button>
        </MotionBox>
      </VStack>
    </Container>
  );
};

export default ProductGrid;
