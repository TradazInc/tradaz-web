import {
  Card,
  HStack,
  Skeleton,
  SkeletonCircle,
  SkeletonText,
  Stack,
} from "@chakra-ui/react";

export const InvitationCardSkeleton = () => (
  <Card.Root w={"full"} maxW={"xl"}>
    <Card.Body>
      <HStack mb={6} gap={3}>
        <SkeletonCircle size={10} flexShrink={0} />
        <Stack gap={1}>
          <Skeleton w={32} h={4} />
          <Skeleton w={44} h={4} />
        </Stack>
      </HStack>
      <SkeletonText noOfLines={2} />
    </Card.Body>
    <Card.Footer>
      <Skeleton flex={1} h={10} />
      <Skeleton flex={1} h={10} />
    </Card.Footer>
  </Card.Root>
);
