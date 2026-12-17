"use client";

import { Image, Marquee } from "@chakra-ui/react";

export const ConnectedPlatformsMarquee = () => (
  <Marquee.Root reverse autoFill>
    <Marquee.Edge side="start" />
    <Marquee.Viewport>
      <Marquee.Content>
        {connectedPlatforms.map((platform, index) => (
          <Marquee.Item key={index} px="2rem">
            <ConnectedPlatformImage platform={platform} />
          </Marquee.Item>
        ))}
      </Marquee.Content>
    </Marquee.Viewport>
    <Marquee.Edge side="end" />
  </Marquee.Root>
);

interface ConnectedPlatform {
  src: string;
  srcDark?: string;
  label: string;
}

const ConnectedPlatformImage = ({
  platform,
}: {
  platform: ConnectedPlatform;
}) => {
  return platform.srcDark ? (
    <>
      <Image
        src={platform.src}
        alt={platform.label}
        h={8}
        w="auto"
        _light={{ display: "none" }}
      />
      <Image
        src={platform.srcDark}
        alt={platform.label}
        h={8}
        w="auto"
        _dark={{ display: "none" }}
      />
    </>
  ) : (
    <Image src={platform.src} alt={platform.label} h={8} w="auto" />
  );
};

const connectedPlatforms: ConnectedPlatform[] = [
  { src: "/opay.svg", label: "Opay" },
  { src: "/moniepoint.svg", label: "Moniepoint" },
  {
    src: "/paystackLight.svg",
    srcDark: "/paystackDark.svg",
    label: "Paystack",
  },
  { src: "/monnify.svg", label: "Monnify" },
  { src: "/geminiLight.svg",srcDark:"/geminiDark.svg", label: "Gemini" },
  { src: "/resendLight.svg", srcDark: "/resendDark.svg", label: "Resend" },
  { src: "/puckLight.svg", srcDark: "/puckDark.svg", label: "Puck" },
];
