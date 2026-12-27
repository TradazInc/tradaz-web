import type { ContactInfoProps } from "./ContactInfo";
import type { CopyrightProps } from "./Copyright";
import type { FooterBrandProps } from "./FooterBrand";
import type { SocialLinksProps } from "./SocialLinks";

// Used for newly added components and by the default footer template.
// Blank contact details and social URLs are hidden on the live store until filled in

export const footerBrandDefaults: FooterBrandProps = {
  tagline: "Quality products, delivered to you.",
  logoHeight: 32,
};

export const contactInfoDefaults: ContactInfoProps = {
  title: "Contact us",
  phone: "",
  whatsapp: "",
  email: "",
  address: "",
  hours: "",
};

export const socialLinksDefaults: SocialLinksProps = {
  links: [
    { platform: "instagram", url: "" },
    { platform: "x", url: "" },
    { platform: "facebook", url: "" },
  ],
};

export const copyrightDefaults: CopyrightProps = {
  text: "All rights reserved.",
};
