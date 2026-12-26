import { IconButton } from "@chakra-ui/react";
import { PuckComponent } from "@puckeditor/core";
import NextLink from "next/link";
import { LuShoppingCart } from "react-icons/lu";

export const CartButton: PuckComponent<object> = ({ puck }) => {
  /* No href while editing, so clicks in the Puck editor don't navigate away */
  return (
    <IconButton asChild rounded={"full"} variant={"outline"} size={"sm"}>
      {puck.isEditing ? (
        <a>
          <LuShoppingCart />
        </a>
      ) : (
        <NextLink href="/cart">
          <LuShoppingCart />
        </NextLink>
      )}
    </IconButton>
  );
};
