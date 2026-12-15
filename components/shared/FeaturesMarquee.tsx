import { Card, Circle, HStack, Marquee, Text } from "@chakra-ui/react";
import {
  LuBadgePercent,
  LuCircleUser,
  LuCoins,
  LuGlobe,
  LuHandCoins,
  LuMapPin,
  LuTag,
} from "react-icons/lu";
import { MdOutlineQueryStats } from "react-icons/md";

export const FeaturesMarquee = () => (
  <Marquee.Root autoFill pauseOnInteraction>
    <Marquee.Viewport>
      <Marquee.Content>
        {marqueeItems.map((item, i) => (
          <Marquee.Item key={i}>
            {item.icon && (
              <Card.Root size={"sm"} h={8} py={5} justifyContent={'center'}>
                <Card.Body h={"inherit"} asChild>
                  <HStack gap={3}>
                    <Circle
                      size={6}
                      bg={"bg.emphasized"}
                      color={"bg.inverted"}
                    >
                      <item.icon size={14} aria-hidden />
                    </Circle>
                    <Text fontSize={"xs"}>{item.label}</Text>
                  </HStack>
                </Card.Body>
              </Card.Root>
            )}
          </Marquee.Item>
        ))}
      </Marquee.Content>
    </Marquee.Viewport>
  </Marquee.Root>
);

const marqueeItems = [
  { icon: LuCoins, label: "Multi-currency", bg: "#EDF5FE" },
  { icon: LuMapPin, label: "Multiple Locations", bg: "#FFF8E7" },
  { icon: LuTag, label: "Manage Inventories", bg: "#EDF5FE" },
  { icon: MdOutlineQueryStats, label: "Analytics", bg: "#FBE6EA" },
  { icon: LuCircleUser, label: "Staff Accounts", bg: "#FFF8E7" },
  { icon: LuBadgePercent, label: "Run Discounts", bg: "#FBE6EA" },
  { icon: LuGlobe, label: "Business Website", bg: "#EBF6F0" },
  { icon: LuHandCoins, label: "Instant Payment Confirmation", bg: "#EBF6F0" },
];
