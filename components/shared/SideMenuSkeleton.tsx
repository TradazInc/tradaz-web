import { SideMenuContainer } from "@/components/shared/SideMenuContainer";
import { HStack, Skeleton, VStack } from "@chakra-ui/react";

// Rows per section. The real menu depends on permissions that are still loading
const sections = [2, 4, 5, 4, 3];

export const SideMenuSkeleton = () => (
  <SideMenuContainer aria-busy>
    {sections.map((rows, section) => (
      <VStack key={section} w={"full"} align={"stretch"}>
        <Skeleton w={"60%"} h={5} />
        {Array.from({ length: rows }, (_, row) => (
          <HStack key={row} gap={2}>
            <Skeleton boxSize={4} flexShrink={0} />
            <Skeleton w={row % 2 ? "45%" : "60%"} h={5} />
          </HStack>
        ))}
      </VStack>
    ))}
  </SideMenuContainer>
);
