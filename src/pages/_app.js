import "@/styles/globals.css";
import { ChakraProvider, extendTheme } from "@chakra-ui/react";

// Custom Edgerunners theme
const theme = extendTheme({
  colors: {
    brand: {
      50: "#fefce8",
      100: "#fef3c7",
      200: "#fde68a",
      300: "#fcd34d",
      400: "#fbbf24",
      500: "#f59e0b",
      600: "#d97706",
      700: "#b45309",
      800: "#92400e",
      900: "#78350f",
    },
    edgerunners: {
      yellow: "#fbbf24",
      dark: "#0f0f0f",
      neon: "#00ff88",
      pink: "#ff0080",
      purple: "#8b5cf6",
      blue: "#06b6d4",
      orange: "#f59e0b",
      gray: "#64748b",
      lightGray: "#f5f5f5",
    },
  },
  fonts: {
    heading: "Inter, sans-serif",
    body: "Inter, sans-serif",
  },
  styles: {
    global: {
      body: {
        bg: "white",
        color: "black",
        fontFamily: "body",
      },
    },
  },
  components: {
    Button: {
      variants: {
        cyberpunk: {
          bg: "linear-gradient(45deg, #00ff88, #06b6d4)",
          color: "black",
          fontWeight: "bold",
          border: "2px solid #00ff88",
          _hover: {
            bg: "linear-gradient(45deg, #06b6d4, #00ff88)",
            transform: "translateY(-2px)",
            boxShadow: "0 10px 25px rgba(0, 255, 136, 0.3)",
          },
          _active: {
            transform: "translateY(0)",
          },
        },
        neon: {
          bg: "transparent",
          color: "cyberpunk.neon",
          border: "2px solid #00ff88",
          fontWeight: "bold",
          _hover: {
            bg: "cyberpunk.neon",
            color: "black",
            boxShadow: "0 0 20px #00ff88",
          },
        },
      },
    },
    Card: {
      variants: {
        cyberpunk: {
          container: {
            bg: "rgba(15, 23, 42, 0.8)",
            border: "1px solid #06b6d4",
            borderRadius: "xl",
            backdropFilter: "blur(10px)",
            _hover: {
              borderColor: "#00ff88",
              boxShadow: "0 0 30px rgba(6, 182, 212, 0.3)",
              transform: "translateY(-5px)",
            },
          },
        },
      },
    },
  },
});

export default function App({ Component, pageProps }) {
  return (
    <ChakraProvider theme={theme}>
      <Component {...pageProps} />
    </ChakraProvider>
  );
}
