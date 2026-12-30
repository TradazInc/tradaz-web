import type { AuthFormProps } from "./AuthForm";

// Used for newly added components and by the default sign-in template

export const authFormDefaults: AuthFormProps = {
  signin: {
    label: "Sign In",
    heading: "Welcome back",
    description: "Sign in to view your cart and orders.",
    submitLabel: "Sign In",
  },
  signup: {
    label: "Sign Up",
    heading: "Create your account",
    description: "Sign up to start shopping.",
    submitLabel: "Sign Up",
  },
  tabStyle: "pill",
  buttonColor: "gray",
  width: "lg",
  surface: "plain",
  showGoogle: true,
};
