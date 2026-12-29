import {
  HStack,
  Skeleton,
  SkeletonCircle,
  Stack,
  VStack,
} from "@chakra-ui/react";
import { TableSkeleton } from "./TableSkeleton";

export const CheckoutSkeleton = ({ steps = 3 }: { steps?: number }) => (
  <VStack w={"full"} gap={4} align={"stretch"}>
    {/* Steps */}
    <HStack my={1} gap={6} justify={"space-between"}>
      {Array.from({ length: steps }, (_, index) => (
        <HStack key={index} flex={1} gap={3}>
          <SkeletonCircle size={8} flexShrink={0} />
          <Stack gap={1} w={"full"}>
            <Skeleton w={"60%"} h={5} />
            <Skeleton w={"80%"} h={4} hideBelow={"md"} />
          </Stack>
        </HStack>
      ))}
    </HStack>

    {/* Cart items */}
    <Skeleton w={72} maxW={"full"} h={8} rounded={"full"} />
    <TableSkeleton columns={7} rows={4} />

    <HStack justify={"space-between"}>
      <Skeleton w={16} h={9} />
      <Skeleton w={16} h={9} />
    </HStack>
  </VStack>
);
