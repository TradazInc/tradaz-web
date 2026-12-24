import { createSystem, defaultConfig, defineConfig } from "@chakra-ui/react";

const config = defineConfig({
  theme: {
    tokens: {
      colors: {
        gold: {
          50: { value: "#DCB023" },
          100: { value: "#DCB023" },
          200: { value: "#DCB023" },
          300: { value: "#DCB023" },
          400: { value: "#DCB023" },
          500: { value: "#DCB023" },
          600: { value: "#DCB023" },
          700: { value: "#DCB023" },
          800: { value: "#DCB023" },
          900: { value: "#DCB023" },
          950: { value: "#DCB023" },
        },
      },
      fonts: {
        body: { value: "var(--font-raleway), system-ui, sans-serif" },
        heading: { value: "var(--font-space-grotesk), system-ui, sans-serif" },
        mono: { value: "var(--font-raleway), system-ui, sans-serif" },
      },
    },
    semanticTokens: {
      colors: {
        gold: {
          solid: { value: "{colors.gold.600}" },
          contrast: { value: "white" },
          fg: {
            value: { _light: "{colors.gold.700}", _dark: "{colors.gold.300}" },
          },
          muted: {
            value: { _light: "{colors.gold.200}", _dark: "{colors.gold.800}" },
          },
          subtle: {
            value: { _light: "{colors.gold.100}", _dark: "{colors.gold.900}" },
          },
          emphasized: {
            value: { _light: "{colors.gold.300}", _dark: "{colors.gold.700}" },
          },
          focusRing: { value: "{colors.gold.600}" },
        },
      },
    },
  },
  globalCss: {
    "html, body": {
      fontFamily: "body",
      fontWeight: "medium",
    },
    /* Force cloudinary iFrame to light mode for transparent canvas */
    'iframe[src^="https://upload-widget.cloudinary.com/"]': {
      colorScheme: "light",
    },
    /* Puck editor colours, mapped to Chakra semantic tokens (light/dark mode) */
    ":root": {
      "--puck-color-surface": "{colors.bg} !important",
      "--puck-color-surface-subtle": "{colors.bg.subtle} !important",
      "--puck-color-surface-muted": "{colors.bg.muted} !important",
      "--puck-color-surface-inverse": "{colors.bg.inverted} !important",

      "--puck-color-text": "{colors.fg} !important",
      "--puck-color-text-secondary": "{colors.fg.muted} !important",
      "--puck-color-text-muted": "{colors.fg.subtle} !important",
      "--puck-color-text-subtle": "{colors.fg.subtle} !important",
      "--puck-color-text-disabled":
        "color-mix(in srgb, {colors.fg.subtle} 60%, transparent) !important",
      "--puck-color-text-inverse": "{colors.fg.inverted} !important",

      "--puck-color-border": "{colors.border} !important",
      "--puck-color-border-muted": "{colors.border.muted} !important",
      "--puck-color-border-hover": "{colors.border.emphasized} !important",
      "--puck-color-border-inverse": "{colors.border.inverted} !important",
      "--puck-color-bg-disabled": "{colors.bg.muted} !important",

      /* Interactive: solid fg, with fg tints for the soft backgrounds */
      "--puck-color-interactive": "{colors.fg} !important",
      "--puck-color-interactive-hover": "{colors.fg.muted} !important",
      "--puck-color-interactive-active": "{colors.fg.muted} !important",
      "--puck-color-interactive-subtle":
        "color-mix(in srgb, {colors.fg} 6%, transparent) !important",
      "--puck-color-interactive-soft":
        "color-mix(in srgb, {colors.fg} 10%, transparent) !important",
      "--puck-color-interactive-soft-hover":
        "color-mix(in srgb, {colors.fg} 16%, transparent) !important",
      "--puck-color-interactive-neutral-hover": "{colors.bg.muted} !important",
      "--puck-color-interactive-inverse-hover":
        "{colors.fg.inverted} !important",
      "--puck-color-interactive-inverse-active":
        "{colors.fg.inverted} !important",

      "--puck-color-focus-ring": "{colors.fg} !important",
      "--puck-color-selection-border": "{colors.fg} !important",
      "--puck-color-selection-bg":
        "color-mix(in srgb, {colors.fg} 10%, transparent) !important",
      "--puck-color-line-placeholder": "{colors.fg} !important",
    },
  },
});

export const system = createSystem(defaultConfig, config);
