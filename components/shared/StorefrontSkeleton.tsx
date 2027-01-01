import { PageContainer } from "@/components/shared/PageContainer";
import {
  HStack,
  Skeleton,
  SkeletonCircle,
  Spacer,
  VStack,
} from "@chakra-ui/react";
import { StorefrontProductGridSkeleton } from "./ProductGridSkeleton";

interface Props {
  children?: React.ReactNode; // page body, the home page's if left out
}

export const StorefrontSkeleton = ({ children }: Props) => (
  <PageContainer aria-busy>
    <VStack minH={"100vh"} w={"full"} px={{ base: 8, md: 16, lg: 24 }} gapY={4}>
      <HStack w={"full"} gap={4} px={4} py={2}>
        <Skeleton w={24} h={8} />
        <Skeleton w={72} h={8} rounded={"full"} hideBelow={"md"} />
        <Skeleton w={40} h={8} rounded={"full"} hideBelow={"md"} />
        <Spacer />
        <SkeletonCircle size={9} />
        <SkeletonCircle size={9} />
        <SkeletonCircle size={9} />
      </HStack>

      {children ?? (
        <>
          <Skeleton w={"full"} h={"300px"} rounded={"2xl"} />
          <StorefrontProductGridSkeleton />
        </>
      )}
    </VStack>
  </PageContainer>
);
