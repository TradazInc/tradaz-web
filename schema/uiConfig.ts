import type { Data } from "@puckeditor/core";
import { z } from "zod";
import { PuckDataSchema } from "./puck";

const UIConfigOutputSchema = z.object({
  id: z.cuid2(),
  page: PuckDataSchema.nullable(),
  createdAt: z.iso.datetime(),
  organizationId: z.cuid2(),
});

// Get (by business id)
export const GetUIConfigOutputSchema = UIConfigOutputSchema.nullable();
export type GetUIConfigOutputData = z.infer<typeof GetUIConfigOutputSchema>;

// Get storefront (public, by business slug)
export const GetStorefrontUIConfigParamsSchema = z.object({
  slug: z.string(),
});

export const GetStorefrontUIConfigOutputSchema = UIConfigOutputSchema.pick({
  page: true,
})
  .extend({
    organization: z.object({
      id: z.string(),
      name: z.string(),
      logo: z.string().nullable(),
    }),
  })
  .nullable();
export type GetStorefrontUIConfigOutputData = z.infer<
  typeof GetStorefrontUIConfigOutputSchema
>;

// Create (upsert)
export const CreateUIConfigInputSchema = z.object({ page: PuckDataSchema });
export type CreateUIConfigInputData = z.input<typeof CreateUIConfigInputSchema>;

export const CreateUIConfigOutputSchema = UIConfigOutputSchema;

// Delete
export const DeleteUIConfigOutputSchema = CreateUIConfigOutputSchema.pick({
  id: true,
});

export const emptyPage = { root: { props: {} }, content: [] } satisfies Data;
