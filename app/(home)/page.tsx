import { FeaturesMarquee } from "@/components/shared/FeaturesMarquee";
import {
  HomePageMenu,
  HopePageMenuItem,
} from "@/components/shared/HomePageMenu";
import { PageContainer } from "@/components/shared/PageContainer";
import { PageItemContainer } from "@/components/shared/PageItemContainer";
import { TradazDashboard } from "@/components/shared/TradazDashboard";
import { TradazLogo } from "@/components/shared/TradazLogo";
import { ColorModeButton } from "@/components/ui/color-mode";
import {
  Box,
  Button,
  Container,
  Flex,
  HStack,
  Heading,
  SimpleGrid,
  Spacer,
  Text,
  VStack,
} from "@chakra-ui/react";
import NextLink from "next/link";
import { FaGlobeAfrica, FaReadme } from "react-icons/fa";
import { GiReceiveMoney } from "react-icons/gi";
import { LuChevronDown, LuUsers } from "react-icons/lu";
import { MdOutlineInventory2, MdWorkOutline } from "react-icons/md";

export default function page() {
  return (
    <PageContainer px={28}>
      <PageItemContainer
        py={4}
        bg={"bg"}
        position={"sticky"}
        top={0}
        zIndex={9999}
      >
        <TradazLogo h={4} />
        <HomePageMenu data={solutionsMenuItems}>
          <Button variant={"ghost"} size="sm">
            Solutions <LuChevronDown />
          </Button>
        </HomePageMenu>
        <HomePageMenu data={companyMenuItems}>
          <Button variant={"ghost"} size="sm">
            Company <LuChevronDown />
          </Button>
        </HomePageMenu>

        <Spacer />

        <ColorModeButton rounded="full" />
        <Button variant={"outline"} size={"sm"} asChild>
          <NextLink href="/merchant/signin">Sign In</NextLink>
        </Button>
        <Button size={"sm"} colorPalette={"green"} asChild>
          <NextLink href="/merchant/signin">Get Started</NextLink>
        </Button>
      </PageItemContainer>

      <PageItemContainer my={4} py={12} justify={"center"}>
        <VStack alignItems={"center"} gapY={6}>
          <VStack alignItems={"inherit"} gapY={-9}>
            <Heading textStyle="6xl">Sell everywhere.</Heading>
            <Heading color={"green"} textStyle="6xl">
              Scale effortlessly.
            </Heading>
          </VStack>
          <Text maxW={{ base: "full", md: "60%" }} textAlign={"center"}>
            Run your online storefronts, physical retail branches, and vendor
            marketplaces from one unified platform. Set up your custom brand
            page in minutes—no coding required.
          </Text>
          <Button size={"md"} colorPalette={"green"} px={12} asChild>
            <NextLink href="/merchant/signin">Get Started</NextLink>
          </Button>
        </VStack>
      </PageItemContainer>

      <PageItemContainer my={4} px={12} justify={"center"}>
        <FeaturesMarquee />
      </PageItemContainer>

      <PageItemContainer my={4} px={12} justify={"center"}>
        <Box
          borderWidth="6px"
          display="flex"
          justifyContent="center"
          rounded={"lg"}
        >
          <TradazDashboard />
        </Box>
      </PageItemContainer>

      <Box as="section">
        <VStack gap="3" textAlign="center" mb={16}>
          <Heading as="h2" size="xl">
            How to Join
          </Heading>
          <Text color="fg.muted" fontSize="lg">
            Get your business up and running in three simple steps.
          </Text>
        </VStack>

        <SimpleGrid columns={{ base: 1, md: 3 }} gap={4}>
          {steps.map((step) => (
            <Box
              key={step.id}
              bg="bg.panel"
              p={8}
              rounded="2xl"
              borderWidth="1px"
              borderColor="bg.emphasized"
              textAlign="center"
              transition="transform 0.2s ease"
              _hover={{ transform: "translateY(-5px)" }}
            >
              <Flex
                w={14}
                h={14}
                mx="auto"
                bg="green.500"
                color="white"
                rounded="full"
                align="center"
                justify="center"
                fontSize="2xl"
                fontWeight="bold"
                mb={6}
              >
                {step.id}
              </Flex>
              <Heading as="h3" size="md" mb={4}>
                {step.title}
              </Heading>
              <Text color="fg.muted" lineHeight="tall">
                {step.description}
              </Text>
            </Box>
          ))}
        </SimpleGrid>
      </Box>

      <Container maxW="container.lg">
        <Flex
          direction={{ base: "column", md: "row" }}
          justify="space-between"
          align="center"
          gap={4}
        >
          <TradazLogo />

          <Text color="fg.muted" fontSize="sm">
            © {new Date().getFullYear()} Tradaz. All rights reserved.
          </Text>

          <HStack gap={6}>
            <NextLink href="/terms">
              <Text
                color="fg.muted"
                fontSize="sm"
                _hover={{ color: "green.500" }}
              >
                Terms
              </Text>
            </NextLink>
            <NextLink href="/privacy">
              <Text
                color="fg.muted"
                fontSize="sm"
                _hover={{ color: "green.500" }}
              >
                Privacy
              </Text>
            </NextLink>
          </HStack>
        </Flex>
      </Container>
    </PageContainer>
  );
}

const steps = [
  {
    id: 1,
    title: "Join",
    description: "Create your account in seconds to access the platform.",
  },
  {
    id: 2,
    title: "Create Business",
    description: "Register your business and set up its profile.",
  },
  {
    id: 3,
    title: "Create Branch",
    description: "Add your collections and start selling to your customers.",
  },
];

const solutionsMenuItems: HopePageMenuItem[] = [
  {
    icon: <FaGlobeAfrica />,
    title: "Sell Online",
    description: "Get a website, custom domains, run sales etc.",
    href: "/",
  },
  {
    icon: <GiReceiveMoney />,
    title: "Collect Payments",
    description: "Recieve Local and International payments for your business",
    href: "/",
  },
  {
    icon: <MdOutlineInventory2 />,
    title: "Manage Inventory",
    description: "Generate SKUs and manage products",
    href: "/",
  },
  {
    icon: <LuUsers />,
    title: "Manage Business Operations",
    description: "Manage Staff, Store locations and Expenses",
    href: "/",
  },
];

const companyMenuItems: HopePageMenuItem[] = [
  {
    icon: <FaReadme />,
    title: "About Us",
    description: "Learn why businesses choose Tradaz",
    href: "/about",
  },
  {
    icon: <MdWorkOutline />,
    title: "Careers",
    description: "Build the future of E-commerce with us",
    href: "/careers",
  },
];
