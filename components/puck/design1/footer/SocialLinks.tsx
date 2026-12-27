import { toHref } from "@/utilities/href";
import { HStack, IconButton, Text } from "@chakra-ui/react";
import { PuckComponent } from "@puckeditor/core";
import type { IconType } from "react-icons";
import {
  FaFacebookF,
  FaInstagram,
  FaTiktok,
  FaWhatsapp,
  FaXTwitter,
  FaYoutube,
} from "react-icons/fa6";

const platforms = {
  instagram: { label: "Instagram", Icon: FaInstagram },
  x: { label: "X", Icon: FaXTwitter },
  facebook: { label: "Facebook", Icon: FaFacebookF },
  tiktok: { label: "TikTok", Icon: FaTiktok },
  whatsapp: { label: "WhatsApp", Icon: FaWhatsapp },
  youtube: { label: "YouTube", Icon: FaYoutube },
} satisfies Record<string, { label: string; Icon: IconType }>;

export type SocialPlatform = keyof typeof platforms;

export const socialPlatformOptions = Object.entries(platforms).map(
  ([value, { label }]) => ({ value: value as SocialPlatform, label }),
);

export interface SocialLinksProps {
  links: { platform: SocialPlatform; url: string }[];
}

export const SocialLinks: PuckComponent<SocialLinksProps> = ({
  links,
  puck,
}) => {
  const { dragRef, isEditing } = puck;

  // Links without a URL are only shown while editing
  const visibleLinks = isEditing
    ? links
    : links.filter(({ url }) => toHref(url));
  if (!isEditing && !visibleLinks.length) return <></>;

  return (
    <HStack ref={dragRef} gap={2} wrap="wrap" alignSelf="flex-start">
      {visibleLinks.map(({ platform, url }, index) => {
        const { label, Icon } = platforms[platform];
        return (
          <IconButton
            key={index}
            asChild
            aria-label={label}
            variant="outline"
            rounded="full"
            size="sm"
          >
            {/* No href while editing, so clicks in the Puck editor don't navigate away */}
            {isEditing ? (
              <a>
                <Icon />
              </a>
            ) : (
              <a href={toHref(url)} target="_blank" rel="noopener noreferrer">
                <Icon />
              </a>
            )}
          </IconButton>
        );
      })}
      {!visibleLinks.length && (
        <Text color="fg.muted" textStyle="sm">
          Add social links
        </Text>
      )}
    </HStack>
  );
};
