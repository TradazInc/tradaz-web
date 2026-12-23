import { SlotComponent } from "@puckeditor/core";

export interface FooterProps {
  Content: SlotComponent;
}

export const Footer = ({ Content }: FooterProps) => {
  return <Content />;
};
