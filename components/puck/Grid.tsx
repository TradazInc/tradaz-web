import { SlotComponent } from "@puckeditor/core";

export interface GridProps {
  Content: SlotComponent;
}

export const Grid = ({ Content }: GridProps) => {
  return (
    <Content
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(4, 1fr)",
        gap: 16,
      }}
    />
  );
};
