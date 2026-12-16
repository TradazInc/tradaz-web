"use client";

import { Image, Marquee } from "@chakra-ui/react";

export const ConnectedPlatformsMarquee = () => (
  <Marquee.Root reverse autoFill>
    <Marquee.Edge side="start" />
    <Marquee.Viewport>
      <Marquee.Content>
        {connectedPlatforms.map((item) => (
          <Marquee.Item key={item.label} px="2rem">
            {item.srcDark ? (
              <>
                <Image
                  src={item.src}
                  alt={item.label}
                  h={8}
                  w="auto"
                  _light={{ display: "none" }}
                />
                <Image
                  src={item.srcDark}
                  alt={item.label}
                  h={8}
                  w="auto"
                  _dark={{ display: "none" }}
                />
              </>
            ) : (
              <Image src={item.src} alt={item.label} h={8} w="auto" />
            )}
          </Marquee.Item>
        ))}
      </Marquee.Content>
    </Marquee.Viewport>
    <Marquee.Edge side="end" />
  </Marquee.Root>
);

const connectedPlatforms: { src: string; srcDark?: string; label: string }[] = [
  { src: "/opay.svg", label: "Opay" },
  { src: "/moniepoint.svg", label: "Moniepoint" },
  { src: "/paystack.svg", label: "Paystack" },
  { src: "/monnify.svg", label: "Monnify" },
  { src: "/resendLight.svg", srcDark: "/resendDark.svg", label: "Resend" },
];
