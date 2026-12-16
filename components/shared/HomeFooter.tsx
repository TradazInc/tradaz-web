import { TradazLogo } from "@/components/shared/TradazLogo";
import {
  HStack,
  IconButton,
  Link,
  Separator,
  Stack,
  Text,
  VStack,
} from "@chakra-ui/react";
import NextLink from "next/link";
import { FaFacebookF, FaInstagram, FaXTwitter } from "react-icons/fa6";

export const HomeFooter = () => {
  return (
    <VStack w={"full"} alignItems={"stretch"} gapY={8}>
      <Separator />
      <Stack
        direction={{ base: "column", md: "row" }}
        justifyContent={"space-between"}
        gap={10}
      >
        <VStack alignItems={"flex-start"} gapY={4} maxW={"sm"}>
          <TradazLogo h={4} />
          <Text color={"fg.muted"} textStyle={"sm"}>
            Sell everywhere. Scale effortlessly.
          </Text>
          <HStack gap={2}>
            {socialLinks.map((social) => (
              <IconButton
                key={social.label}
                aria-label={social.label}
                variant={"outline"}
                rounded={"full"}
                size={"sm"}
                asChild
              >
                <a href={social.href} target="_blank" rel="noopener noreferrer">
                  {social.icon}
                </a>
              </IconButton>
            ))}
          </HStack>
        </VStack>

        <HStack alignItems={"flex-start"} gap={16}>
          {footerSections.map((section) => (
            <VStack key={section.title} alignItems={"flex-start"} gapY={3}>
              <Text fontWeight={"medium"}>{section.title}</Text>
              {section.links.map((link) => (
                <Link
                  key={link.label}
                  color={"fg.muted"}
                  textStyle={"sm"}
                  _hover={{ color: "fg" }}
                  asChild
                >
                  <NextLink href={link.href}>{link.label}</NextLink>
                </Link>
              ))}
            </VStack>
          ))}
        </HStack>
      </Stack>
      <Separator />
      <Text color={"fg.muted"} textStyle={"xs"} textAlign={"center"}>
        © {new Date().getFullYear()} Tradaz. All rights reserved.
      </Text>
    </VStack>
  );
};

const socialLinks = [
  {
    label: "Instagram",
    href: "https://instagram.com/tradaz",
    icon: <FaInstagram />,
  },
  { label: "Twitter", href: "https://x.com/tradaz", icon: <FaXTwitter /> },
  {
    label: "Facebook",
    href: "https://facebook.com/tradaz",
    icon: <FaFacebookF />,
  },
];

const footerSections = [
  {
    title: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Careers", href: "/careers" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of Service", href: "/terms" },
    ],
  },
];
