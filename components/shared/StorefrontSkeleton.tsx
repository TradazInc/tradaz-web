import { PageContainer } from "@/components/shared/PageContainer";
import {
  HStack,
  Skeleton,
  SkeletonCircle,
  Spacer,
  VStack,
} from "@chakra-ui/react";
import { StorefrontProductGridSkeleton } from "./ProductGridSkeleton";

export const StorefrontSkeleton = () => (
  <PageContainer aria-busy>
    <VStack minH={"100vh"} w={"full"} px={{ base: 8, md: 16, lg: 24 }} gapY={4}>
      <HStack w={"full"} gap={4} px={4} py={2}>
        <Skeleton w={24} h={8} />
        <Skeleton w={72} h={8} rounded={"full"} hideBelow={"md"} />
        <Spacer />
        <SkeletonCircle size={9} />
        <SkeletonCircle size={9} />
        <SkeletonCircle size={9} />
      </HStack>

      <Skeleton w={"full"} h={"300px"} rounded={"2xl"} />
      <StorefrontProductGridSkeleton />
    </VStack>
  </PageContainer>
);
