import { BillingStack } from "@/components/shared/BillingStack";
import { ConnectedPlatformsMarquee } from "@/components/shared/ConnectedPlatformsMarquee";
import { FeaturesMarquee } from "@/components/shared/FeaturesMarquee";
import { HomeFooter } from "@/components/shared/HomeFooter";
import {
  HomePageMenu,
  HopePageMenuItem,
} from "@/components/shared/HomePageMenu";
import { HowItWorksStack } from "@/components/shared/HowItWorksStack";
import { PageContainer } from "@/components/shared/PageContainer";
import { PageItemContainer } from "@/components/shared/PageItemContainer";
import { ReviewMarquee } from "@/components/shared/ReviewMarquee";
import { TradazDashboard } from "@/components/shared/TradazDashboard";
import { TradazLogo } from "@/components/shared/TradazLogo";
import { RatingStack, VerifyStack } from "@/components/shared/TrustedBySection";
import { ColorModeButton } from "@/components/ui/color-mode";
import {
  Box,
  Button,
  HStack,
  Spacer,
  StackSeparator,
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
    <PageContainer
      px={32}
      borderEndColor={"border.emphasized"}
      borderStartColor={"border.emphasized"}
    >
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

      <PageItemContainer py={16}>
        <VStack alignItems={"center"} gapY={6}>
          <VStack alignItems={"inherit"} gapY={-9}>
            <Text textStyle="6xl">Sell everywhere.</Text>
            <Text color={"green"} textStyle="6xl">
              Scale effortlessly.
            </Text>
          </VStack>
          <Text
            maxW={{ base: "full", md: "60%" }}
            textAlign={"center"}
            textStyle={"lg"}
            color={"fg.muted"}
          >
            Run your online storefronts, manage staff, physical retail branches,
            and vendor marketplaces from one unified platform. Set up your
            custom brand page in minutes no coding required.
          </Text>
          <Button size={"md"} colorPalette={"green"} px={12} asChild>
            <NextLink href="/merchant/signin">Get Started</NextLink>
          </Button>
        </VStack>
      </PageItemContainer>

      <PageItemContainer py={4}>
        <FeaturesMarquee />
      </PageItemContainer>

      <PageItemContainer py={6} justify={"center"}>
        <Box
          borderWidth="6px"
          display="flex"
          justifyContent="center"
          rounded={"lg"}
        >
          <TradazDashboard />
        </Box>
      </PageItemContainer>

      <PageItemContainer py={10}>
        <VStack w={"full"} gapY={8}>
          <VStack>
            <Text textStyle="4xl">How Tradaz Works</Text>
            <Text color={"fg.muted"}>
              Launching and managing your multi-store retail business is
              straightforward.
            </Text>
          </VStack>
          <HowItWorksStack />
        </VStack>
      </PageItemContainer>

      <PageItemContainer py={24}>
        <VStack w={"full"} gapY={8}>
          <VStack>
            <Text textStyle="4xl">Connected Platforms</Text>
            <Text color={"fg.muted"}>
              These business tools and many more to come, work well with your
              Tradaz business
            </Text>
          </VStack>
          <ConnectedPlatformsMarquee />
        </VStack>
      </PageItemContainer>

      <PageItemContainer py={20}>
        <VStack w={"full"} alignItems={"center"} gapY={8}>
          <Text textStyle="4xl">Trusted by more than 10 thousand SMEs</Text>
          <HStack
            gap={8}
            w={"full"}
            justifyContent={"center"}
            separator={<StackSeparator alignSelf={"stretch"} />}
          >
            <VerifyStack />
            <RatingStack />
          </HStack>
          <ReviewMarquee />
        </VStack>
      </PageItemContainer>

      <PageItemContainer py={16}>
        <VStack w={"full"} gapY={8}>
          <VStack>
            <Text textStyle="4xl">Save up to 20% on a yearly plan</Text>
            <Text color={"fg.muted"}>
              Pay less for more subscription coverage when you bulk purchase.
            </Text>
          </VStack>
          <BillingStack />
        </VStack>
      </PageItemContainer>

      <PageItemContainer mt={20} mb={8}>
        <HomeFooter />
      </PageItemContainer>
    </PageContainer>
  );
}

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
