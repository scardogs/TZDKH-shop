import {
  Box,
  Container,
  Heading,
  Text,
  Button,
  Grid,
  GridItem,
  VStack,
  HStack,
  Icon,
  Image,
} from "@chakra-ui/react";
import {
  FaYoutube,
  FaFacebook,
  FaTwitter,
  FaInstagram,
  FaTumblr,
  FaTwitch,
} from "react-icons/fa";

const Footer = () => {
  return (
    <Box bg="edgerunners.dark" py={12} position="relative">
      <Container maxW="container.xl">
        <VStack spacing={8}>
          {/* Social Media */}
          <VStack spacing={4}>
            <HStack spacing={6}>
              <Text color="white" fontWeight="bold" fontSize="lg">
                FIND US ON
              </Text>
              <HStack spacing={4}>
                <Icon as={FaYoutube} color="edgerunners.yellow" boxSize={6} />
                <Icon as={FaFacebook} color="edgerunners.yellow" boxSize={6} />
                <Icon as={FaTwitter} color="edgerunners.yellow" boxSize={6} />
                <Icon as={FaInstagram} color="edgerunners.yellow" boxSize={6} />
                <Icon as={FaTumblr} color="edgerunners.yellow" boxSize={6} />
                <Icon as={FaTwitch} color="edgerunners.yellow" boxSize={6} />
              </HStack>
            </HStack>

            {/* ESRB Rating */}
            <Box
              bg="white"
              color="black"
              px={3}
              py={1}
              borderRadius="md"
              fontWeight="black"
              fontSize="lg"
            >
              M
            </Box>
          </VStack>

          {/* Legal Links */}
          <HStack spacing={8} flexWrap="wrap" justify="center">
            <Button variant="link" color="gray.400" size="sm">
              Terms of Use & Privacy Policy
            </Button>
            <Button variant="link" color="gray.400" size="sm">
              Careers
            </Button>
            <Button variant="link" color="gray.400" size="sm">
              User Agreement
            </Button>
            <Button variant="link" color="gray.400" size="sm">
              Fan Content Guidelines
            </Button>
            <Button variant="link" color="gray.400" size="sm">
              Cookie Declaration
            </Button>
            <Button variant="link" color="gray.400" size="sm">
              REDmod
            </Button>
            <Button variant="link" color="gray.400" size="sm">
              English
            </Button>
          </HStack>

          {/* Copyright */}
          <VStack spacing={4}>
            <Text color="gray.500" fontSize="sm" textAlign="center">
              © 2024 TZDKH. All rights reserved.
            </Text>

            {/* Company Logos */}
            <HStack spacing={8} opacity={0.7}>
              <Text color="white" fontWeight="bold" fontSize="sm">
                TZDKH
              </Text>
              <Text color="white" fontWeight="bold" fontSize="sm">
                WEAR CONFIDENCE
              </Text>
              <Text color="white" fontWeight="bold" fontSize="sm">
                LIVE BOLD
              </Text>
            </HStack>
          </VStack>
        </VStack>
      </Container>
    </Box>
  );
};

export default Footer;
