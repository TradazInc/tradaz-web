import { Box, Flex } from "@chakra-ui/react";
import { SlotComponent } from "@puckeditor/core";

export interface LayoutProps {
  header: SlotComponent;
  body: SlotComponent;
  footer: SlotComponent;
}

export const Layout = ({ header, body, footer }: LayoutProps) => {
  return (
    <Flex direction={"column"} minH={"100vh"} w="full" px={24} py={0} my={0}>
      <Header Content={header} />
      <Body Content={body} />
      <Footer Content={footer} />
    </Flex>
  );
};

export interface HeaderProps {
  Content: SlotComponent;
}

export const Header = ({ Content }: HeaderProps) => {
  return (
    <Box
      as="header"
      bg="bg"
      w="full"
      top={0}
      zIndex="sticky"
      position="sticky"
      borderBottomWidth="1px"
    >
      <Content
        as="nav"
        minEmptyHeight={56}
        style={{
          display: "flex",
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
    <Box as="footer" w="full" borderTopWidth="1px">
      <Content
        minEmptyHeight={80}
        style={{ display: "flex", flexDirection: "column", gap: 16 }}
      />
    </Box>
  );
};
