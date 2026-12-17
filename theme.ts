import { createSystem, defaultConfig, defineConfig } from "@chakra-ui/react";

const config = defineConfig({
  theme: {
    tokens: {
      colors: {
        gold: {
          50: { value: "#fefbe8" },
          100: { value: "#ffebc6" },
          200: { value: "#edd77f" },
          300: { value: "#ffdb89" },
          400: { value: "#e9c00f" },
          500: { value: "#e9ab09" },
          600: { value: "#efbf04" },
          700: { value: "#c19902" },
          800: { value: "#947501" },
          900: { value: "#6a5301" },
          950: { value: "#433300" },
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
    recipes: {
      heading: {
        base: {
          fontWeight: "normal",
          textTransform: "uppercase",
        },
      },
    },
  },
  globalCss: {
    "html, body": {
      fontFamily: "body",
      fontWeight: "medium",
    },
    "h1, h2, h3, h4, h5, h6": {
      fontFamily: "heading",
      fontWeight: "normal",
      textTransform: "uppercase",
    },
    /* Force cloudinary iFrame to light mode for transparent canvas */
    'iframe[src^="https://upload-widget.cloudinary.com/"]': {
      colorScheme: "light",
    },
    /* Dark mode for the Puck editor (it has no built-in dark theme). */
    ".dark": {
      "--puck-color-surface": "var(--puck-color-grey-01) !important",
      "--puck-color-surface-subtle": "var(--puck-color-grey-02) !important",
      "--puck-color-surface-muted": "var(--puck-color-grey-03) !important",
      "--puck-color-surface-inverse": "var(--puck-color-grey-12) !important",

      "--puck-color-text": "var(--puck-color-grey-12) !important",
      "--puck-color-text-secondary": "var(--puck-color-grey-08) !important",
      "--puck-color-text-muted": "var(--puck-color-grey-07) !important",
      "--puck-color-text-subtle": "var(--puck-color-grey-06) !important",
      "--puck-color-text-disabled": "var(--puck-color-grey-05) !important",
      "--puck-color-text-inverse": "var(--puck-color-grey-01) !important",

      "--puck-color-border": "var(--puck-color-grey-03) !important",
      "--puck-color-border-muted": "var(--puck-color-grey-02) !important",
      "--puck-color-border-hover": "var(--puck-color-grey-05) !important",
      "--puck-color-border-inverse": "var(--puck-color-grey-08) !important",
      "--puck-color-bg-disabled": "var(--puck-color-grey-03) !important",

      "--puck-color-interactive-neutral-hover":
        "var(--puck-color-grey-03) !important",
      "--puck-color-interactive-subtle":
        "var(--puck-color-azure-02) !important",
      "--puck-color-interactive-soft": "var(--puck-color-azure-02) !important",
      "--puck-color-interactive-soft-hover":
        "var(--puck-color-azure-03) !important",
    },
  },
});

export const system = createSystem(defaultConfig, config);
