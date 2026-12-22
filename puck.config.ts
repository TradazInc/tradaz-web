import { Config } from "@puckeditor/core";

export interface PuckProps {}

export interface PuckRootProps {
  title: string;
}

export const puckConfig: Config<PuckProps, PuckRootProps> = {
  root: {
    fields: { title: { type: "text" } },
    defaultProps: { title: "Home" },
  },
  categories: {
    layout: { components: [] },
    navigation: { components: [] },
    media: { components: [] },
    catalog: { components: [] },
    promotions: { components: [] },
    typography: { components: [] },
  },
  components: {},
};
