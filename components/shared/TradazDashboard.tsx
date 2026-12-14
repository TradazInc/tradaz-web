"use client";

import dashboardDark from "@/public/dashboardDark.png";
import dashboardLight from "@/public/dashboardLight.png";
import { Image, ImageProps } from "@chakra-ui/react";

const dashboardImageStyles: ImageProps = {
  alt: "Tradaz hero image",
  objectFit: "cover",
  maxH: "450px",
  w: "full",
  rounded: "lg",
};

export const TradazDashboard = (props: ImageProps) => (
  <>
    <Image
      {...dashboardImageStyles}
      src={dashboardLight.src}
      _dark={{ display: "none" }}
      {...props}
    />
    <Image
      {...dashboardImageStyles}
      src={dashboardDark.src}
      display="none"
      _dark={{ display: "block" }}
      {...props}
    />
  </>
);
