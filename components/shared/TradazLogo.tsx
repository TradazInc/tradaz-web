"use client";

import tradazDark from "@/public/tradazDark.png";
import tradazLight from "@/public/tradazLight.png";
import { Image, ImageProps } from "@chakra-ui/react";

const logoImageStyles: ImageProps = {
  maxW: { base: 100, md: 150 },
};

export const TradazLogo = (props: ImageProps) => (
  <>
    <Image
      src={tradazLight.src}
      {...logoImageStyles}
      _dark={{ display: "none" }}
      {...props}
    />
    <Image
      src={tradazDark.src}
      {...logoImageStyles}
      display="none"
      _dark={{ display: "block" }}
      {...props}
    />
  </>
);
