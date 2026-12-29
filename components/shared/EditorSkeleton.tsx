import { HStack, Skeleton, Stack } from "@chakra-ui/react";

// Drag-and-drop storefront editor: a header, then blocks | canvas | fields
export const EditorSkeleton = () => (
  <Stack w={"full"} h={"80vh"} gap={4}>
    <HStack justify={"space-between"}>
      <Skeleton w={20} h={9} />
      <HStack>
        <Skeleton w={36} h={9} />
        <Skeleton w={24} h={9} />
      </HStack>
    </HStack>
    <HStack flex={1} gap={4} align={"stretch"}>
      <Skeleton w={"20%"} hideBelow={"md"} />
      <Skeleton flex={1} />
      <Skeleton w={"20%"} hideBelow={"md"} />
    </HStack>
  </Stack>
);
