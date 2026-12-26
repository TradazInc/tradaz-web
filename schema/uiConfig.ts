import { z } from "zod";
import { Page } from "./enums";
import { LayoutDataSchema, PuckDataSchema } from "./puck";

// Get (by business id): the shared layout and all saved pages
export const GetUIConfigOutputSchema = z
  .object({
    id: z.cuid2(),
    layout: LayoutDataSchema.nullable(),
    pages: z.array(z.object({ page: z.enum(Page), data: PuckDataSchema })),
    createdAt: z.iso.datetime(),
    organizationId: z.cuid2(),
  })
  .nullable();
export type GetUIConfigOutputData = z.infer<typeof GetUIConfigOutputSchema>;

// Get store page (public, by business slug)
export const GetStorePageParamsSchema = z.object({
  slug: z.string(),
  key: z.enum(Page),
});

export const GetStorePageOutputSchema = z.object({
  organization: z.object({
    id: z.string(),
    name: z.string(),
    logo: z.string().nullable(),
  }),
  layout: LayoutDataSchema.nullable(),
  page: PuckDataSchema.nullable(),
});
export type GetStorePageOutputData = z.infer<typeof GetStorePageOutputSchema>;

// Upsert (publishes one page; saves the page and the shared layout)
export const UpsertUIConfigParamsSchema = z.object({ key: z.enum(Page) });

export const UpsertUIConfigInputSchema = z.object({
  layout: LayoutDataSchema,
  page: PuckDataSchema,
});
export type UpsertUIConfigInputData = z.input<typeof UpsertUIConfigInputSchema>;

export const UpsertUIConfigOutputSchema = UpsertUIConfigInputSchema;

// Delete
export const DeleteUIConfigOutputSchema = z.object({ id: z.cuid2() });
