import { Image, Link, Text } from "@chakra-ui/react";
import { Metadata, PuckComponent } from "@puckeditor/core";
import NextLink from "next/link";

export interface LogoProps {
  height: number;
}

interface LogoMetadata extends Metadata {
  business?: { name: string; logo?: string | null };
}

export const Logo: PuckComponent<LogoProps> = ({ height, puck }) => {
  const { business } = puck.metadata as LogoMetadata;
  const name = business?.name ?? "Store";

  const content = business?.logo ? (
    <Image src={business.logo} alt={name} h={`${height}px`} w="auto" />
  ) : (
    <Text fontWeight="bold" fontSize="lg">
      {name}
    </Text>
  );

  /* No href while editing, so clicks in the Puck editor don't navigate away */
  return (
    <Link asChild flexShrink={0} _hover={{ textDecoration: "none" }}>
      {puck.isEditing ? (
        <a>{content}</a>
      ) : (
        <NextLink href="/">{content}</NextLink>
      )}
    </Link>
  );
};
