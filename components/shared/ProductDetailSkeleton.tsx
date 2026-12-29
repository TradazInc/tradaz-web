import {
  Box,
  Card,
  SimpleGrid,
  Skeleton,
  SkeletonText,
  Stack,
  StackSeparator,
  VStack,
} from "@chakra-ui/react";

export const ProductDetailSkeleton = ({
  variations = 3,
}: {
  variations?: number;
}) => (
  <>
    <Stack
      w={"full"}
      gap={{ sm: 4, md: 10 }}
      direction={{ base: "column", md: "row" }}
    >
      <Box w={{ base: "full", md: "60%" }}>
        <Skeleton w={"full"} aspectRatio={4 / 3} />
      </Box>
      <VStack
        gapY={8}
        align={"flex-start"}
        separator={<StackSeparator />}
        w={{ base: "full", md: "40%" }}
      >
        <Skeleton w={"70%"} h={10} />
        <SkeletonText noOfLines={5} gap={4} />
        <SkeletonText noOfLines={3} gap={4} />
      </VStack>
    </Stack>

    <SimpleGrid columns={{ base: 1, md: 2, "2xl": 3 }} gap={3} w={"full"}>
      {Array.from({ length: variations }, (_, index) => (
        <Card.Root key={index} size={{ base: "sm", md: "lg" }} w={"full"}>
          <Card.Body gapY={2}>
            <Skeleton w={28} h={7} />
            <SkeletonText noOfLines={5} />
          </Card.Body>
        </Card.Root>
      ))}
    </SimpleGrid>
  </>
);
