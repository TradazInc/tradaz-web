"use client";

import { StorefrontProductGridSkeleton } from "@/components/shared/ProductGridSkeleton";
import { useApprovedProducts } from "@/hooks/product";
import {
  GetAllApprovedProductOutputData,
  GetAllApprovedProductOutputItemData,
} from "@/schema/product";
import { parseCursorData } from "@/utilities/parsePageData";
import {
  Button,
  Center,
  SimpleGrid,
  Spinner,
  Text,
  VStack,
} from "@chakra-ui/react";
import { useMemo } from "react";
import InfiniteScroll from "react-infinite-scroll-component";
import { ProductCard } from "./ProductCard";

export interface ProductGridProps {
  products: GetAllApprovedProductOutputItemData[];
}

interface Props extends ProductGridProps {
  organizationId: string | undefined;
  initialProducts?: Promise<GetAllApprovedProductOutputData[]>;
  isEditing: boolean;
}

export const ProductGrid = ({
  products: placeholders,
  organizationId,
  initialProducts,
  isEditing,
}: Props) => {
  const { data, size, setSize, error, mutate } = useApprovedProducts(
    organizationId,
    undefined, // all stores of the business
    {
      fallbackData: initialProducts,
      isPaused: () => !organizationId, // never fetch products across businesses
    },
  );
  const { flatData: products, hasMore } = useMemo(
    () => parseCursorData(data),
    [data],
  );

  // Still loading the first page
  if (organizationId && !data && !error) {
    return <StorefrontProductGridSkeleton />;
  }

  // No business yet, or the store has no approved products: show the placeholders
  if (!organizationId || (data && products.length === 0)) {
    return <ProductCards products={placeholders} />;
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
      <ProductCards
        products={products}
        organizationId={isEditing ? undefined : organizationId}
      />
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

const ProductCards = ({
  products,
  organizationId,
}: {
  products: GetAllApprovedProductOutputItemData[];
  organizationId?: string;
}) => (
  <SimpleGrid columns={{ base: 2, md: 4, "2xl": 5 }} gap={5} w="full">
    {products.map((product) => (
      <ProductCard
        key={product.id}
        product={product}
        organizationId={organizationId}
      />
    ))}
  </SimpleGrid>
);
