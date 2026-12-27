import type { StorefrontMetadata } from "@/schema/puck";
import { Text } from "@chakra-ui/react";
import { PuckComponent } from "@puckeditor/core";

export interface CopyrightProps {
  text: string;
}

export const Copyright: PuckComponent<CopyrightProps> = ({ text, puck }) => {
  const { dragRef } = puck;
  const { business } = puck.metadata as StorefrontMetadata;

  // Full width, so it takes its own row in the footer
  return (
    <Text
      ref={dragRef}
      flexBasis="100%"
      pt={4}
      borderTopWidth="1px"
      color="fg.muted"
      textStyle="xs"
      textAlign="center"
    >
      © {new Date().getFullYear()} {business?.name ?? "Store"}. {text}
    </Text>
  );
};
