"use client";

import { toaster } from "@/components/ui/toaster";
import { useSignOut } from "@/hooks/auth";
import { useSession } from "@/hooks/session";
import { errorToastOptions } from "@/utilities/errorToastOptions";
import { IconButton, Menu } from "@chakra-ui/react";
import NextLink from "next/link";
import { LuLogOut, LuPackage, LuUser } from "react-icons/lu";

interface Props {
  isEditing: boolean;
}

export const AccountMenu = ({ isEditing }: Props) => {
  const { data: session } = useSession();
  const { trigger, isMutating } = useSignOut();

  const handleSignOut = async () => {
    if (isEditing) return;
    const promise = toaster.promise(trigger(), {
      loading: { title: "Signing out…", description: "Please wait" },
      success: { title: "Signed out", description: "See you soon" },
      error: errorToastOptions,
    });
    if (!promise) return;
    try {
      const data = await promise.unwrap();
      if (data.success) window.location.assign("/");
    } catch {} // Toast handled by the `error` option
  };

  // Links have no href while editing, so clicks in the Puck editor don't navigate away
  if (!session) {
    return (
      <IconButton asChild rounded={"full"} variant={"outline"} size={"sm"}>
        {isEditing ? (
          <a>
            <LuUser />
          </a>
        ) : (
          <NextLink href="/signin">
            <LuUser />
          </NextLink>
        )}
      </IconButton>
    );
  }

  return (
    <Menu.Root>
      <Menu.Trigger asChild>
        <IconButton rounded={"full"} variant={"outline"} size={"sm"}>
          <LuUser />
        </IconButton>
      </Menu.Trigger>
      <Menu.Positioner>
        <Menu.Content>
          <Menu.Item value="orders" asChild>
            {isEditing ? (
              <a>
                <LuPackage />
                Orders
              </a>
            ) : (
              <NextLink href="/orders">
                <LuPackage />
                Orders
              </NextLink>
            )}
          </Menu.Item>
          <Menu.Item
            value="signout"
            color="fg.error"
            _hover={{ bg: "bg.error", color: "fg.error" }}
            onClick={handleSignOut}
            disabled={isMutating}
          >
            <LuLogOut />
            Sign out
          </Menu.Item>
        </Menu.Content>
      </Menu.Positioner>
    </Menu.Root>
  );
};
