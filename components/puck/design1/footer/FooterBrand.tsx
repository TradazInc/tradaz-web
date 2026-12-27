import { Text, VStack } from "@chakra-ui/react";
import { PuckComponent } from "@puckeditor/core";
import { Logo } from "../header/Logo";

export interface FooterBrandProps {
  tagline: string;
  logoHeight: number;
}

export const FooterBrand: PuckComponent<FooterBrandProps> = ({
  id,
  tagline,
  logoHeight,
  puck,
}) => {
  const { dragRef } = puck;

  return (
    <VStack ref={dragRef} alignItems="flex-start" gapY={4} maxW="sm">
      <Logo id={`${id}-logo`} height={logoHeight} puck={puck} />
      {tagline && (
        <Text color="fg.muted" textStyle="sm">
          {tagline}
        </Text>
      )}
    </VStack>
  );
};
