"use client";

import { Image, Marquee } from "@chakra-ui/react";

export const ConnectedPlatformsMarquee = () => (
  <Marquee.Root reverse autoFill>
    <Marquee.Edge side="start" />
    <Marquee.Viewport>
      <Marquee.Content>
        {connectedPlatforms.map((item) => (
          <Marquee.Item key={item.label} px="2rem">
            <Image src={item.src} alt={item.label} h={8} w="auto" />
          </Marquee.Item>
        ))}
      </Marquee.Content>
    </Marquee.Viewport>
    <Marquee.Edge side="end" />
  </Marquee.Root>
);

const connectedPlatforms = [
  { src: "/OPay_id6sbCso4N_1.svg", label: "Opay" },
  { src: "/Moniepoint_Group_Logo_0.svg", label: "Moniepoint" },
  { src: "/Paystack_idSL4BuSLF_0.svg", label: "Paystack" },
  { src: "/Monnify_idd_hoTCde_1.svg", label: "Monnify" },
];
