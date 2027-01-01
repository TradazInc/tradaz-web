import {
  Box,
  Button,
  Center,
  Heading,
  Stack,
  Text,
  VStack,
} from "@chakra-ui/react";
import type { ProductDetailsProps } from "./ProductDetails";

/** Layout of a product page without a product, so its settings can be previewed in the editor. */
export const EmptyProduct = ({
  submitLabel,
  buttonColor,
  imagePosition,
  showBrand,
  showStock,
}: ProductDetailsProps) => (
  <Stack
    w="full"
    py={4}
    gap={{ base: 6, md: 10 }}
    align="flex-start"
    direction={{
      base: "column",
      md: imagePosition === "right" ? "row-reverse" : "row",
    }}
  >
    <Box w={{ base: "full", md: "50%" }}>
      <Center
        w="full"
        aspectRatio={1}
        rounded="2xl"
        bg="bg.muted"
        color="fg.muted"
      >
        Product image
      </Center>
    </Box>

    <VStack w={{ base: "full", md: "50%" }} align="flex-start" gap={5}>
      <VStack align="flex-start" gap={1}>
        {showBrand && <Text color="fg.muted">Brand</Text>}
        <Heading as="h1" size={{ base: "2xl", md: "4xl" }}>
          Product name
        </Heading>
      </VStack>
      <Text textStyle="2xl" fontWeight="medium">
        Price
      </Text>
      {showStock && (
        <Text textStyle="sm" color="fg.muted">
          Stock left
        </Text>
      )}
      <Button w="full" colorPalette={buttonColor}>
        {submitLabel}
      </Button>
      <Text>Product description</Text>
    </VStack>
  </Stack>
);
