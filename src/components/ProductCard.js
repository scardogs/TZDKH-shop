import {
  Box,
  Heading,
  Text,
  Button,
  Image,
  Badge,
  HStack,
  VStack,
  Icon,
  chakra,
} from "@chakra-ui/react";
import { motion } from "framer-motion";
import { FaShoppingCart, FaHeart, FaStar } from "react-icons/fa";

const MotionCard = chakra(motion.div);

const ProductCard = ({ product, index = 0 }) => {
  return (
    <MotionCard
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      variant="cyberpunk"
      p={6}
      h="100%"
      cursor="pointer"
    >
      <VStack spacing={4} align="stretch">
        <Box position="relative">
          <Image
            src={product.image}
            alt={product.name}
            borderRadius="lg"
            h="250px"
            objectFit="cover"
            w="100%"
          />
          <Badge
            position="absolute"
            top={2}
            right={2}
            colorScheme={product.badge === "Limited" ? "red" : "cyan"}
            variant="solid"
          >
            {product.badge}
          </Badge>
        </Box>

        <VStack spacing={3} align="start">
          <HStack justify="space-between" w="100%">
            <Text fontSize="sm" color="cyan.400" fontWeight="semibold">
              {product.category}
            </Text>
            <HStack spacing={1}>
              <Icon as={FaStar} color="yellow.400" />
              <Text fontSize="sm" color="gray.300">
                {product.rating}
              </Text>
            </HStack>
          </HStack>

          <Heading size="md" color="white">
            {product.name}
          </Heading>

          <Text fontSize="sm" color="gray.400" noOfLines={2}>
            {product.description}
          </Text>

          <HStack justify="space-between" w="100%">
            <VStack align="start" spacing={0}>
              <Text fontSize="lg" fontWeight="bold" color="green.400">
                ${product.price}
              </Text>
              <Text
                fontSize="sm"
                color="gray.500"
                textDecoration="line-through"
              >
                ${product.originalPrice}
              </Text>
            </VStack>

            <HStack spacing={2}>
              <Button size="sm" variant="ghost" color="gray.400">
                <Icon as={FaHeart} />
              </Button>
              <Button size="sm" variant="cyberpunk">
                <Icon as={FaShoppingCart} />
              </Button>
            </HStack>
          </HStack>
        </VStack>
      </VStack>
    </MotionCard>
  );
};

export default ProductCard;
