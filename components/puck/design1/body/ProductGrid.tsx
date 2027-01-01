"use client";

import EmptyPage from "@/components/shared/EmptyPage";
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
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useMemo } from "react";
import InfiniteScroll from "react-infinite-scroll-component";
import { ProductCard } from "./ProductCard";

interface Props {
  organizationId: string | undefined;
  initialProducts?: Promise<GetAllApprovedProductOutputData[]>;
  isEditing: boolean;
}

export const ProductGrid = ({
  organizationId,
  initialProducts,
  isEditing,
}: Props) => {
  const { replace } = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const isFiltered =
    searchParams.has("categoryId") || searchParams.has("productSearch");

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

  // Still loading the business (in the editor) or the first page
  if (!organizationId || (!data && !error)) {
    return <StorefrontProductGridSkeleton />;
  }

  // Nothing matches the search or category
  if (isFiltered && data && products.length === 0) {
    return (
      <VStack w="full">
        <EmptyPage
          title="No products found"
          description="Try another search or category."
        />
        <Button size="sm" variant="subtle" onClick={() => replace(pathname)}>
          Clear filters
        </Button>
      </VStack>
    );
  }

  // The store has no approved products
  if (data && products.length === 0) {
    return (
      <EmptyPage
        title="No products yet"
        description="Products will show here once they're available."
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
