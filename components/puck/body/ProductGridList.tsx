"use client";

import { useApprovedProducts } from "@/hooks/product";
import { parseCursorData } from "@/utilities/parsePageData";
import {
  Button,
  Card,
  Center,
  FormatNumber,
  Image,
  SimpleGrid,
  Spinner,
  Text,
  VStack,
} from "@chakra-ui/react";
import { useMemo } from "react";
import InfiniteScroll from "react-infinite-scroll-component";

export interface PlaceholderProduct {
  name: string;
  description: string;
  price: number;
  image: string;
}

interface Props {
  organizationId: string | undefined;
  placeholders: PlaceholderProduct[];
}

export const ProductGridList = ({ organizationId, placeholders }: Props) => {
  const { data, size, setSize, error, mutate } = useApprovedProducts(
    organizationId,
    undefined, // all stores of the business
    { isPaused: () => !organizationId }, // never fetch products across businesses
  );
  const { flatData, hasMore } = useMemo(() => parseCursorData(data), [data]);

  const products = useMemo<ProductCardProps[]>(
    () =>
      flatData.map((product) => {
        const prices = product.variations.map(({ price }) => price);
        return {
          id: product.id,
          name: product.name,
          description: product.description,
          price: prices.length ? Math.min(...prices) : undefined,
          image: product.images[0]?.url,
        };
      }),
    [flatData],
  );

  // Still loading the first page
  if (organizationId && !data && !error) {
    return (
      <Center w="full" py={10}>
        <Spinner />
      </Center>
    );
  }

  // No business yet, or the store has no approved products: show the placeholders
  if (!organizationId || (data && products.length === 0)) {
    return (
      <ProductGrid
        products={placeholders.map((product, index) => ({
          id: `placeholder-${index}`,
          ...product,
        }))}
      />
    );
  }

  return (
    <InfiniteScroll
      dataLength={products.length}
      next={() => setSize(size + 1)}
      hasMore={hasMore && !error}
      loader={
        <Center w="full" py={6}>
          <Spinner />
        </Center>
      }
      style={{ overflow: "visible" }} // don't clip card shadows
    >
      <ProductGrid products={products} />
      {error && (
        <VStack w="full" mt={4}>
          <Text color="fg.muted">Products unavailable. Retry to continue.</Text>
          <Button size="md" variant="subtle" onClick={() => mutate()}>
            Retry
          </Button>
        </VStack>
      )}
    </InfiniteScroll>
  );
};

const ProductGrid = ({ products }: { products: ProductCardProps[] }) => (
  <SimpleGrid columns={{ base: 2, md: 3, "2xl": 4 }} gap={5} w="full">
    {products.map((product) => (
      <ProductCard key={product.id} product={product} />
    ))}
  </SimpleGrid>
);

interface ProductCardProps {
  id: string;
  name: string;
  description?: string | null;
  price?: number;
  image?: string;
}

const ProductCard = ({ product }: { product: ProductCardProps }) => (
  <Card.Root overflow="hidden">
    {product.image ? (
      <Image
        src={product.image}
        alt={product.name}
        aspectRatio={1}
        objectFit="cover"
      />
    ) : (
      <Center aspectRatio={1} bg="bg.muted" color="fg.muted">
        No image
      </Center>
    )}
    <Card.Body gap="2">
      <Card.Title lineClamp={1}>{product.name}</Card.Title>
      {product.description && (
        <Card.Description lineClamp={2}>{product.description}</Card.Description>
      )}
      {product.price !== undefined && (
        <Text textStyle="xl" fontWeight="medium" letterSpacing="tight" mt="2">
          <FormatNumber value={product.price} style="currency" currency="NGN" />
        </Text>
      )}
    </Card.Body>
    <Card.Footer gap="2">
      <Button variant="solid">Buy now</Button>
      <Button variant="ghost">Add to cart</Button>
    </Card.Footer>
  </Card.Root>
);
