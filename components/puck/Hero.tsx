import { Box } from "@chakra-ui/react";

export interface HeroProps {
  title: string;
}

export const Hero = ({ title }: HeroProps) => {
  return <Box>{title}</Box>;
};
