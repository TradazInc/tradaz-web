"use client"

import { Avatar, Card, HStack, Marquee, Text } from "@chakra-ui/react";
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
    <Marquee.Edge side="start" />
    <Marquee.Viewport>
      <Marquee.Content>
        {marqueeItems.map((item, i) => (
          <Marquee.Item key={i}>
            {item.icon && (
              <Card.Root size={"sm"} h={8} py={5} justifyContent={"center"}>
                <Card.Body h={"inherit"} asChild>
                  <HStack gap={3}>
                    <Avatar.Root boxSize={6}>
                      <Avatar.Fallback>
                        <item.icon size={14} aria-hidden />
                      </Avatar.Fallback>
                    </Avatar.Root>
                    <Text fontSize={"xs"}>{item.label}</Text>
                  </HStack>
                </Card.Body>
              </Card.Root>
            )}
          </Marquee.Item>
        ))}
      </Marquee.Content>
    </Marquee.Viewport>
    <Marquee.Edge side="end" />
  </Marquee.Root>
);

const marqueeItems = [
  { icon: LuCoins, label: "Multi-currency" },
  { icon: LuMapPin, label: "Multiple Locations" },
  { icon: LuTag, label: "Manage Inventories" },
  { icon: MdOutlineQueryStats, label: "Analytics" },
  { icon: LuCircleUser, label: "Staff Accounts" },
  { icon: LuBadgePercent, label: "Run Discounts" },
  { icon: LuGlobe, label: "Business Website" },
  { icon: LuHandCoins, label: "Instant Payment Confirmation" },
];
