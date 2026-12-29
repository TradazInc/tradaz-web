import { StackProps, StackSeparator, VStack } from "@chakra-ui/react";

export const SideMenuContainer = (props: StackProps) => (
  <VStack
    p={5}
    gapY={2}
    w={"full"}
    minH={"full"}
    borderRightWidth={"1px"}
    separator={<StackSeparator />}
    {...props}
  />
);
