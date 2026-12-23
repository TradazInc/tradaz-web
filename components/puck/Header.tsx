import { SlotComponent } from "@puckeditor/core";

export interface HeaderProps {
  Content: SlotComponent;
}

export const Header = ({ Content }: HeaderProps) => {
  return <Content />;
};
