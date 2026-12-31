import GridContainer from "@/components/shared/GridContainer";
import {
  Card,
  HStack,
  SimpleGrid,
  Skeleton,
  SkeletonText,
} from "@chakra-ui/react";

interface Props {
  count?: number;
}

// Merchant product inventory
export const ProductGridSkeleton = ({ count = 8 }: Props) => (
  <GridContainer>
    {Array.from({ length: count }, (_, index) => (
      <Card.Root
        key={index}
        w={"full"}
        maxW={"sm"}
        border={"none"}
        overflow={"hidden"}
      >
        <Skeleton w={"full"} aspectRatio={4 / 3} rounded={"none"} />
        <Card.Body gap={2}>
          <HStack justify={"space-between"}>
            <Skeleton w={"50%"} h={6} />
            <Skeleton w={16} h={5} />
          </HStack>
          <SkeletonText noOfLines={2} />
        </Card.Body>
        <Card.Footer justifyContent={"flex-end"}>
          <Skeleton w={16} h={10} />
          <Skeleton w={16} h={10} />
          <Skeleton w={20} h={10} />
        </Card.Footer>
      </Card.Root>
    ))}
  </GridContainer>
);

// Customer-facing storefront
export const StorefrontProductGridSkeleton = ({ count = 8 }: Props) => (
  <SimpleGrid columns={{ base: 2, md: 4, "2xl": 5 }} gap={5} w={"full"}>
    {Array.from({ length: count }, (_, index) => (
      <Card.Root
        key={index}
        border={"none"}
        rounded={"2xl"}
        overflow={"hidden"}
      >
        <Skeleton w={"full"} aspectRatio={1} rounded={"inherit"} />
        <Card.Body gap={2}>
          <Skeleton w={"70%"} h={6} />
          <SkeletonText noOfLines={2} />
          <Skeleton w={"40%"} h={7} mt={2} />
          <HStack gap={2}>
            <Skeleton w={10} h={6} rounded={"full"} />
            <Skeleton w={10} h={6} rounded={"full"} />
          </HStack>
        </Card.Body>
        <Card.Footer>
          <Skeleton w={"full"} h={10} />
        </Card.Footer>
      </Card.Root>
    ))}
  </SimpleGrid>
);
