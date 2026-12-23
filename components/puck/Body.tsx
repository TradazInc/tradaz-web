import { SlotComponent } from "@puckeditor/core";

export interface BodyProps {
  Content: SlotComponent;
}

export const Body = ({ Content }: BodyProps) => {
  return <Content />;
};
