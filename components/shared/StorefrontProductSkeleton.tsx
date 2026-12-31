import {
  Box,
  HStack,
  Skeleton,
  SkeletonText,
  Stack,
  VStack,
} from "@chakra-ui/react";
import { StorefrontSkeleton } from "./StorefrontSkeleton";

export const StorefrontProductSkeleton = () => (
  <StorefrontSkeleton>
    <Stack
      w={"full"}
      py={4}
      gap={{ base: 6, md: 10 }}
      direction={{ base: "column", md: "row" }}
    >
      <Box w={{ base: "full", md: "50%" }}>
        <Skeleton w={"full"} aspectRatio={1} rounded={"2xl"} />
      </Box>
      <VStack w={{ base: "full", md: "50%" }} align={"flex-start"} gap={5}>
        <Skeleton w={"70%"} h={10} />
        <Skeleton w={"40%"} h={8} />
        <HStack gap={3}>
          <Skeleton boxSize={8} rounded={"full"} />
          <Skeleton boxSize={8} rounded={"full"} />
          <Skeleton boxSize={8} rounded={"full"} />
        </HStack>
        <Skeleton w={"full"} h={10} />
        <SkeletonText noOfLines={4} />
      </VStack>
    </Stack>
  </StorefrontSkeleton>
);
