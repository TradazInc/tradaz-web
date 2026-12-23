import { Box, Flex } from "@chakra-ui/react";
import { SlotComponent } from "@puckeditor/core";

export interface LayoutProps {
  nav: SlotComponent;
  body: SlotComponent;
  footer: SlotComponent;
}

export const Layout = ({ nav, body, footer }: LayoutProps) => {
  return (
    <Flex direction="column" minH="100vh" w="full">
      <Header Nav={nav} />
      <Body Content={body} />
      <Footer Content={footer} />
    </Flex>
  );
};

export interface HeaderProps {
  Nav: SlotComponent;
}

export const Header = ({ Nav }: HeaderProps) => {
  return (
    <Box
      as="header"
      position="sticky"
      top={0}
      zIndex="sticky"
      w="full"
      bg="bg"
      borderBottomWidth="1px"
    >
      <Nav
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
