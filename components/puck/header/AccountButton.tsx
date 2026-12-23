import { PuckComponent } from "@puckeditor/core";
import { AccountMenu } from "./AccountMenu";

export const AccountButton: PuckComponent<object> = ({ puck }) => {
  return <AccountMenu isEditing={puck.isEditing} />;
};
