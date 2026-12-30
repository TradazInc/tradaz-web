import { PuckComponent } from "@puckeditor/core";
import { AuthTabs } from "./AuthTabs";

export const tabStyleOptions = [
  { value: "pill", label: "Pill" },
  { value: "line", label: "Line" },
  { value: "enclosed", label: "Enclosed" },
  { value: "outline", label: "Outline" },
] as const;

// Chakra palettes, so text on the button stays readable in light and dark mode
export const buttonColorOptions = [
  { value: "gray", label: "Black / white" },
  { value: "red", label: "Red" },
  { value: "orange", label: "Orange" },
  { value: "green", label: "Green" },
  { value: "teal", label: "Teal" },
  { value: "blue", label: "Blue" },
  { value: "purple", label: "Purple" },
  { value: "pink", label: "Pink" },
] as const;

export const widthOptions = [
  { value: "sm", label: "S" },
  { value: "md", label: "M" },
  { value: "lg", label: "L" },
] as const;

export const surfaceOptions = [
  { value: "plain", label: "Plain" },
  { value: "card", label: "Card" },
] as const;

export interface AuthTabContent {
  label: string;
  heading: string;
  description: string;
  submitLabel: string;
}

export interface AuthFormProps {
  signin: AuthTabContent;
  signup: AuthTabContent;
  tabStyle: (typeof tabStyleOptions)[number]["value"];
  buttonColor: (typeof buttonColorOptions)[number]["value"];
  width: (typeof widthOptions)[number]["value"];
  surface: (typeof surfaceOptions)[number]["value"];
  showGoogle: boolean;
}

// Passes plain props only: `puck` has functions, which can't be sent to a client component
export const AuthForm: PuckComponent<AuthFormProps> = ({
  signin,
  signup,
  tabStyle,
  buttonColor,
  width,
  surface,
  showGoogle,
  puck,
}) => (
  <AuthTabs
    signin={signin}
    signup={signup}
    tabStyle={tabStyle}
    buttonColor={buttonColor}
    width={width}
    surface={surface}
    showGoogle={showGoogle}
    isEditing={puck.isEditing}
  />
);
