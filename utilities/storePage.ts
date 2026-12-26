import type { LayoutData, PuckData, Root } from "@/schema/puck";
import type { UpsertUIConfigInputData } from "@/schema/uiConfig";
import type { Config, Data, DefaultComponents } from "@puckeditor/core";

export type PageTemplate<Components extends DefaultComponents> = Data<
  Components,
  Omit<Root, keyof LayoutData>
>;
type PageBody<Components extends DefaultComponents> = NonNullable<
  PageTemplate<Components>["root"]["props"]
>["body"];

/** Creates a page without the header and footer, which are shared. */
export function createPage<Components extends DefaultComponents>(
  title: string,
  body: PageBody<Components>,
): PageTemplate<Components> {
  return { root: { props: { title, body } }, content: [], zones: {} };
}

/** Narrows the base config to a page whose body accepts only the given components. */
export function createConfig(
  { categories, root, components }: Config,
  body: string[],
): Config {
  const pageCategories = { ...categories, body: { components: body } };

  // Components left out of the config can't be added to the page
  const names = Object.values(pageCategories).flatMap(
    ({ components = [] }) => components,
  );

  return {
    categories: pageCategories,
    root,
    components: Object.fromEntries(
      names.map((name) => [name, components[name]]),
    ),
  };
}

/** Adds the shared header and footer to a page. */
export function mergePage(
  { header, footer }: LayoutData,
  { root, ...rest }: PuckData,
): PuckData {
  return {
    ...rest,
    root: { ...root, props: { ...root.props, header, footer } },
  };
}

/** Separates the shared header and footer from a page, so they're saved once for all pages. */
export function splitPage(data: Data): UpsertUIConfigInputData {
  const { root, ...rest }: PuckData = data;
  const { header = [], footer = [], ...props } = root.props ?? {};

  return {
    layout: { header, footer },
    page: { ...rest, root: { ...root, props } },
  };
}
