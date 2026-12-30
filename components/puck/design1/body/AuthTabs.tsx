"use client";

import SignInForm from "@/components/shared/SignInForm";
import SignUpForm from "@/components/shared/SignUpForm";
import { Card, Heading, Tabs, Text, VStack } from "@chakra-ui/react";
import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { IoIosLogIn } from "react-icons/io";
import { IoCreateOutline } from "react-icons/io5";
import type { AuthFormProps, AuthTabContent } from "./AuthForm";

type AuthTab = "signin" | "signup";

interface Props extends AuthFormProps {
  isEditing: boolean;
}

export const AuthTabs = ({
  signin,
  signup,
  tabStyle,
  buttonColor,
  width,
  surface,
  showGoogle,
  isEditing,
}: Props) => {
  const searchParams = useSearchParams();
  const [editorTab, setEditorTab] = useState<AuthTab>("signin");
  const tabListRef = useRef<HTMLDivElement>(null);

  // The store keeps the tab in the URL. The editor doesn't, as its URL is the dashboard's
  const urlTab = searchParams.get("tab") === "signup" ? "signup" : "signin";
  const tab = isEditing ? editorTab : urlTab;

  const handleTabChange = (nextTab: AuthTab) => {
    if (isEditing) return setEditorTab(nextTab);

    const params = new URLSearchParams(searchParams); // keeps ?next=
    params.set("tab", nextTab);
    window.history.replaceState(null, "", `?${params}`);
  };

  // Makes the tabs clickable in the editor, where Puck's overlay catches clicks
  useEffect(() => {
    if (!isEditing) return;

    let active = true;
    let cleanup: (() => void) | undefined;

    // Imported here to keep the editor's code out of the storefront bundle
    import("@puckeditor/core").then(({ registerOverlayPortal }) => {
      if (active) cleanup = registerOverlayPortal(tabListRef.current);
    });

    return () => {
      active = false;
      cleanup?.();
    };
  }, [isEditing]);

  const formProps = {
    redirectTo: "/", // storefront home, on the store's own host
    colorPalette: buttonColor,
    showGoogle,
    isEditing,
  };

  const tabs = (
    <Tabs.Root
      w="full"
      fitted
      value={tab}
      onValueChange={({ value }) => handleTabChange(value as AuthTab)}
      variant={tabStyle === "pill" ? "plain" : tabStyle}
    >
      <Tabs.List ref={tabListRef}>
        <TabTrigger value="signin" isPill={tabStyle === "pill"}>
          <IoIosLogIn />
          {signin.label}
        </TabTrigger>
        <TabTrigger value="signup" isPill={tabStyle === "pill"}>
          <IoCreateOutline />
          {signup.label}
        </TabTrigger>
      </Tabs.List>

      <Tabs.Content value="signin">
        <TabHeader {...signin} />
        <SignInForm
          {...formProps}
          submitLabel={signin.submitLabel}
          showForgotPassword={false} // no password reset yet
        />
      </Tabs.Content>
      <Tabs.Content value="signup">
        <TabHeader {...signup} />
        <SignUpForm {...formProps} submitLabel={signup.submitLabel} />
      </Tabs.Content>
    </Tabs.Root>
  );

  return (
    <VStack w="full" maxW={width} mx="auto" py={8}>
      {surface === "card" ? (
        <Card.Root w="full" rounded="2xl">
          <Card.Body>{tabs}</Card.Body>
        </Card.Root>
      ) : (
        tabs
      )}
    </VStack>
  );
};

interface TabTriggerProps {
  value: AuthTab;
  isPill: boolean;
  children: React.ReactNode;
}

// Styled when selected instead of using Tabs.Indicator, which can't be measured in the editor's iframe
const TabTrigger = ({ value, isPill, children }: TabTriggerProps) => (
  <Tabs.Trigger
    value={value}
    {...(isPill && {
      rounded: "full",
      _selected: { bg: "gray.subtle", color: "fg", shadow: "xs" },
    })}
  >
    {children}
  </Tabs.Trigger>
);

const TabHeader = ({
  heading,
  description,
}: Pick<AuthTabContent, "heading" | "description">) => {
  if (!heading && !description) return null;

  return (
    <VStack gap={1} py={4} textAlign="center">
      {heading && <Heading size="2xl">{heading}</Heading>}
      {description && <Text color="fg.muted">{description}</Text>}
    </VStack>
  );
};
