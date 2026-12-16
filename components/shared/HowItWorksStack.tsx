import {
  Box,
  HStack,
  Image,
  Link,
  Stack,
  StackSeparator,
  Text,
  VStack,
} from "@chakra-ui/react";
import NextLink from "next/link";
import { FaArrowRight } from "react-icons/fa6";

export const HowItWorksStack = () => {
  return (
    <VStack
      w={"full"}
      gap={{ base: 6, md: 8 }}
      separator={<StackSeparator w={"full"} />}
    >
      {steps.map((step, index) => (
        <HowItWorksCard
          key={step.title}
          {...step}
          step={index + 1}
          reversed={index % 2 === 1}
        />
      ))}
    </VStack>
  );
};

interface GridCardProps {
  title: string;
  description: string;
  href: string;
  image: string;
  step?: number;
  reversed?: boolean;
}

export const HowItWorksCard = ({
  title,
  description,
  href,
  image,
  step,
  reversed = false,
}: GridCardProps) => {
  return (
    <Stack
      direction={{ base: "column", md: reversed ? "row-reverse" : "row" }}
      align={{ base: "stretch", md: "center" }}
      gap={{ base: 8, md: 16 }}
      w="full"
      colorPalette={"green"}
    >
      <VStack flex={1} align="start" gap={5}>
        <HStack>
          <Text
            textStyle={{ base: "3xl", md: "4xl" }}
            fontWeight="bold"
            lineHeight="1"
            color="colorPalette.fg"
          >
            {String(step).padStart(2, "0")}
          </Text>

          <Text
            textStyle={{ base: "2xl", md: "3xl" }}
            fontWeight="bold"
            letterSpacing="tight"
          >
            {title}
          </Text>
        </HStack>

        <Text
          textStyle={{ base: "lg", md: "xl" }}
          color="fg.muted"
          lineHeight="tall"
        >
          {description}
        </Text>

        <Link
          asChild
          color="fg"
          textStyle="lg"
          variant="underline"
          _hover={{
            color: "colorPalette.fg",
            textDecoration: "none",
          }}
        >
          <NextLink href={href}>
            Learn more <FaArrowRight />
          </NextLink>
        </Link>
      </VStack>

      <Box flex={1} w="full" overflow="hidden" borderWidth="2px" bg="bg.subtle">
        <Image
          objectFit="cover"
          w="full"
          aspectRatio={16 / 10}
          src={image}
          alt={title}
        />
      </Box>
    </Stack>
  );
};

const steps: GridCardProps[] = [
  {
    title: "Brand & Storefront Setup",
    description:
      "Claim your unique business link, customize your brand colors, and organize your inventory across multiple physical branches or online catalogs in minutes.",
    href: "/merchant/signin",
    image:
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&h=640&fit=crop&q=80",
  },
  {
    title: "Catalog & Inventory",
    description:
      "Upload products with images, sizes, and categories, then keep stock in sync across every store and source items directly from your vendors.",
    href: "/merchant/signin",
    image:
      "https://images.unsplash.com/photo-1553413077-190dd305871c?w=800&h=640&fit=crop&q=80",
  },
  {
    title: "Omnichannel Selling",
    description:
      "Accept seamless online checkouts via Paystack, OPay, and Moniepoint, or sync directly with your in-store POS terminals—complete with flexible deposit options and loyalty rewards.",
    href: "/merchant/signin",
    image:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=640&fit=crop&q=80",
  },
  {
    title: "Orders & Fulfilment",
    description:
      "Track orders from checkout to doorstep, set your shipping options, and handle exchanges and disputes from a single queue.",
    href: "/merchant/signin",
    image:
      "https://images.unsplash.com/photo-1595246140625-573b715d11dc?w=800&h=640&fit=crop&q=80",
  },
  {
    title: "Marketing & Loyalty",
    description:
      "Run promos and coupons, reward repeat buyers with loyalty points, and build trust with customer reviews and in-app chat.",
    href: "/merchant/signin",
    image:
      "https://images.unsplash.com/photo-1607083206869-4c7672e72a8a?w=800&h=640&fit=crop&q=80",
  },
  {
    title: "Finance & Team",
    description:
      "Monitor revenue, expenses, and reconciliation in real time, invite staff with custom roles, manage payroll, and grow with clear analytics.",
    href: "/merchant/signin",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=640&fit=crop&q=80",
  },
];
