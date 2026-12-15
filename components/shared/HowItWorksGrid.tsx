import { Button, Card, Image, SimpleGrid, Text } from "@chakra-ui/react";
import NextLink from "next/link";
import { FaArrowRight } from "react-icons/fa6";

export const HowItWorksGrid = () => {
  return (
    <SimpleGrid columns={{ base: 1, md: 2 }} gap={6} w={"full"}>
      {steps.map((step) => (
        <HowItWorksGridCard key={step.title} {...step} />
      ))}
    </SimpleGrid>
  );
};

interface GridCardProps {
  title: string;
  description: string;
  href: string;
  image: string;
}

export const HowItWorksGridCard = ({
  title,
  description,
  href,
  image,
}: GridCardProps) => {
  return (
    <Card.Root
      flexDirection="column"
      overflow="hidden"
      w="full"
      border={"none"}
      bg={"bg.subtle"}
      rounded={'4xl'}
    >
      <Card.Body>
        <Card.Title mb="2" textStyle={"2xl"} asChild>
          <Text>{title}</Text>
        </Card.Title>
        <Card.Description textStyle={"lg"}>{description}</Card.Description>
      </Card.Body>
      <Card.Footer>
        <Button variant={"ghost"} textStyle={"lg"} color={'green'} asChild>
          <NextLink href={href}>
            Learn more <FaArrowRight />
          </NextLink>
        </Button>
      </Card.Footer>
      {/* Image height tracks card width, so it stays taller than the text block */}
      <Image
        objectFit="cover"
        w="full"
        aspectRatio={5 / 4}
        src={image}
        alt={title}
      />
    </Card.Root>
  );
};

const steps: GridCardProps[] = [
  {
    title: "Brand & Storefront Setup",
    description:
      "Claim your unique business link, customize your brand colors, and organize your inventory across multiple physical branches or online catalogs in minutes.",
    href: "/merchant/signin",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&h=640&fit=crop&q=80",
  },
  {
    title: "Catalog & Inventory",
    description:
      "Upload products with images, sizes, and categories, then keep stock in sync across every store and source items directly from your vendors.",
    href: "/merchant/signin",
    image: "https://images.unsplash.com/photo-1553413077-190dd305871c?w=800&h=640&fit=crop&q=80",
  },
  {
    title: "Omnichannel Selling",
    description:
      "Accept seamless online checkouts via Paystack, OPay, and Moniepoint, or sync directly with your in-store POS terminals—complete with flexible deposit options and loyalty rewards.",
    href: "/merchant/signin",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=640&fit=crop&q=80",
  },
  {
    title: "Orders & Fulfilment",
    description:
      "Track orders from checkout to doorstep, set your shipping options, and handle exchanges and disputes from a single queue.",
    href: "/merchant/signin",
    image: "https://images.unsplash.com/photo-1595246140625-573b715d11dc?w=800&h=640&fit=crop&q=80",
  },
  {
    title: "Marketing & Loyalty",
    description:
      "Run promos and coupons, reward repeat buyers with loyalty points, and build trust with customer reviews and in-app chat.",
    href: "/merchant/signin",
    image: "https://images.unsplash.com/photo-1607083206869-4c7672e72a8a?w=800&h=640&fit=crop&q=80",
  },
  {
    title: "Finance & Team",
    description:
      "Monitor revenue, expenses, and reconciliation in real time, invite staff with custom roles, manage payroll, and grow with clear analytics.",
    href: "/merchant/signin",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=640&fit=crop&q=80",
  },
];
