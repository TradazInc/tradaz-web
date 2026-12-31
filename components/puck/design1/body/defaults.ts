import type { AuthFormProps } from "./AuthForm";
import type { ProductDetailsProps } from "./ProductDetails";

// Used for newly added components and by the default page templates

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

export const productDetailsDefaults: ProductDetailsProps = {
  submitLabel: "Add to cart",
  buttonColor: "gray",
  imagePosition: "left",
  showBrand: true,
  showStock: true,
};
