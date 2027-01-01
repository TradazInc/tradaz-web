"use client";

import { useProductCategories } from "@/hooks/productCategory";
import { parseCursorData } from "@/utilities/parsePageData";
import {
  Button,
  createListCollection,
  Portal,
  Select,
  Spinner,
} from "@chakra-ui/react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useId, useMemo } from "react";
import InfiniteScroll from "react-infinite-scroll-component";

export interface CategoryFilterProps {
  placeholder: string;
}

interface Props extends CategoryFilterProps {
  organizationId: string | undefined;
  isEditing: boolean;
}

export const CategoryFilter = ({
  placeholder,
  organizationId,
  isEditing,
}: Props) => {
  const { push, replace } = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const categoryId = searchParams.get("categoryId");
  const scrollId = useId();

  const { data, size, setSize, error, mutate, isLoading, isValidating } =
    useProductCategories(organizationId, {
      isPaused: () => !organizationId, // never fetch categories across businesses
    });
  const { flatData: categories, hasMore } = useMemo(
    () => parseCursorData(data),
    [data],
  );
  const collection = useMemo(
    () =>
      createListCollection({
        items: categories,
        itemToValue: ({ id }) => id,
        itemToString: ({ name }) => name,
      }),
    [categories],
  );

  // The selected category can be on a later page. Load until it's found, so its name shows
  const isMissing = !!categoryId && !!data && !collection.has(categoryId);
  useEffect(() => {
    if (isMissing && hasMore && !isValidating && !error) setSize(size + 1);
  }, [isMissing, hasMore, isValidating, error, setSize, size]);

  const handleCategory = (id: string | undefined) => {
    const isHome = pathname === "/"; // the page with the product grid
    const params = new URLSearchParams(isHome ? searchParams : undefined);
    if (id) params.set("categoryId", id);
    else params.delete("categoryId");

    const url = `/?${params}`;
    if (isHome) replace(url);
    else push(url);
  };

  return (
    <Select.Root
      w={{ base: 32, lg: 40 }}
      order={{ base: 1, lg: 0 }} // second row on small screens, next to the search
      flexShrink={0}
      size={"xs"}
      collection={collection}
      value={categoryId ? [categoryId] : []}
      onValueChange={({ value }) => handleCategory(value[0])}
      readOnly={isEditing}
    >
      <Select.HiddenSelect />
      <Select.Control>
        <Select.Trigger borderRadius={"full"} aria-label={placeholder}>
          <Select.ValueText
            placeholder={placeholder}
            textTransform={"capitalize"}
          />
        </Select.Trigger>
        <Select.IndicatorGroup>
          {isLoading && <Spinner size={"xs"} />}
          <Select.ClearTrigger />
          <Select.Indicator />
        </Select.IndicatorGroup>
      </Select.Control>
      <Portal>
        <Select.Positioner>
          <Select.Content id={scrollId} maxH={64}>
            <InfiniteScroll
              dataLength={categories.length}
              hasMore={hasMore && !error}
              next={() => setSize(size + 1)}
              loader={<Spinner size={"xs"} />}
              scrollableTarget={scrollId}
            >
              {collection.items.map((category) => (
                <Select.Item
                  item={category}
                  key={category.id}
                  textTransform={"capitalize"}
                >
                  {category.name}
                  <Select.ItemIndicator />
                </Select.Item>
              ))}
            </InfiniteScroll>
            {error && (
              <Button
                w={"full"}
                size={"xs"}
                variant={"subtle"}
                onClick={() => mutate()}
              >
                Click to retry
              </Button>
            )}
          </Select.Content>
        </Select.Positioner>
      </Portal>
    </Select.Root>
  );
};
