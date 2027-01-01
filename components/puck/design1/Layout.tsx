import { Box, VStack } from "@chakra-ui/react";
import { SlotComponent } from "@puckeditor/core";

export interface LayoutProps {
  header: SlotComponent;
  body: SlotComponent;
  footer: SlotComponent;
}

export const Layout = ({ header, body, footer }: LayoutProps) => {
  return (
    <VStack minH={"100vh"} w="full" px={{ base: 8, md: 16, lg: 24 }} gapY={4}>
      <Header Content={header} />
      <Body Content={body} />
      <Footer Content={footer} />
    </VStack>
  );
};

export interface HeaderProps {
  Content: SlotComponent;
}

export const Header = ({ Content }: HeaderProps) => {
  return (
    <Box
      as="header"
      top={0}
      bg={"bg"}
      w={"full"}
      zIndex={"sticky"}
      position={"sticky"}
    >
      <Content
        as="nav"
        minEmptyHeight={56}
        style={{
          display: "flex",
          flexWrap: "wrap", // controls wrap on small screens
          alignItems: "center",
          gap: 16,
          padding: "8px 16px",
        }}
      />
    </Box>
  );
};

export interface BodyProps {
  Content: SlotComponent;
}

export const Body = ({ Content }: BodyProps) => {
  return (
    <Box as="main" flex={1} w="full">
      <Content
        minEmptyHeight={200}
        style={{ display: "flex", flexDirection: "column", gap: 16 }}
      />
    </Box>
  );
};

export interface FooterProps {
  Content: SlotComponent;
}

export const Footer = ({ Content }: FooterProps) => {
  return (
    <Box as="footer" w="full" mt={12} borderTopWidth="1px">
      <Content
        minEmptyHeight={80}
        style={{
          display: "flex",
          flexWrap: "wrap", // columns stack on small screens
          justifyContent: "space-between",
          gap: "32px 48px",
          padding: "32px 16px 16px",
        }}
      />
    </Box>
  );
};
