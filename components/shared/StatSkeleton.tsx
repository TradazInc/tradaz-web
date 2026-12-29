import { PageItemContainer } from "@/components/shared/PageItemContainer";
import { StatContainer } from "@/components/shared/StatContainer";
import { HStack, Skeleton, Stack, StackProps } from "@chakra-ui/react";

export const StatSkeleton = () => (
  <StatContainer minW={0}>
    <HStack justify={"space-between"}>
      <Skeleton w={20} h={5} flexShrink={1} />
      <Skeleton boxSize={5} flexShrink={0} />
    </HStack>
    <Skeleton w={24} maxW={"full"} h={8} />
    <Skeleton w={28} maxW={"full"} h={4} mb={2} />
  </StatContainer>
);

interface StatRowProps extends Omit<StackProps, "children"> {
  count?: number;
}

export const StatRowSkeleton = ({ count = 4, ...props }: StatRowProps) => (
  <PageItemContainer {...props}>
    {Array.from({ length: count }, (_, index) => (
      <StatSkeleton key={index} />
    ))}
  </PageItemContainer>
);

// A stat row under a "Show more" button
export const AnalyticsSkeleton = ({ count }: { count?: number }) => (
  <Stack gap={4} w={"full"}>
    <Skeleton w={28} h={8} alignSelf={"flex-end"} />
    <StatRowSkeleton count={count} />
  </Stack>
);
