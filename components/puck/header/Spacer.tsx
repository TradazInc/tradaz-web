import { Spacer as ChakraSpacer } from "@chakra-ui/react";
import { PuckComponent } from "@puckeditor/core";

export const Spacer: PuckComponent<object> = ({ puck }) => {
  const { dragRef, isEditing } = puck; // destructured: `puck.dragRef` trips the react-hooks/refs lint

  return (
    <ChakraSpacer
      ref={dragRef}
      aria-hidden
      // Visible (and grabbable) only while editing
      minW={isEditing ? 6 : 0}
      minH={isEditing ? 8 : 0}
      borderWidth={isEditing ? "1px" : 0}
      borderStyle="dashed"
      borderColor="border.emphasized"
      rounded="sm"
    />
  );
};
