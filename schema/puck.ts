import type { Data, Metadata, Slot } from "@puckeditor/core";
import { z } from "zod";
import type {
  GetAllApprovedProductOutputData,
  GetApprovedProductOutputData,
} from "./product";

// Puck Root Schema
const PuckRootDataSchema = z.object({
  title: z.string().optional(),
  props: z.record(z.string(), z.any()).optional(), // whatever the theme's root defines
  readOnly: z.record(z.string(), z.boolean()).optional(),
});

// Puck Content Schema
const PuckComponentDataSchema = z.toZod<Data["content"][number]>()(
  z.object({
    type: z.string(),
    props: z.any(), // component props are typed `any` by Puck
    readOnly: z
      .partialRecord(z.union([z.string(), z.number(), z.symbol()]), z.boolean())
      .optional(),
  }),
);
const PuckContentSchema = z.toZod<Data["content"]>()(
  z.array(PuckComponentDataSchema),
);

// Puck Zones Schema
const PuckZonesSchema = z.toZod<NonNullable<Data["zones"]>>()(
  z.record(z.string(), PuckContentSchema),
);

// Puck Data Schema
export const PuckDataSchema = z.object({
  root: PuckRootDataSchema,
  content: PuckContentSchema,
  zones: PuckZonesSchema.optional(),
});
export type PuckData = z.infer<typeof PuckDataSchema>;

// Layout Schema
export const LayoutDataSchema = z.object({
  header: PuckContentSchema,
  footer: PuckContentSchema,
});
export type LayoutData = z.infer<typeof LayoutDataSchema>;

// Root props of every design. The header and footer are saved separately, so each design needs these slots
export interface Root {
  title?: string;
  header: Slot;
  body: Slot;
  footer: Slot;
}

// Extended Puck Metadata
export interface StorefrontMetadata extends Metadata {
  business?: { id: string; name: string; logo?: string | null };
  initialProducts?: Promise<GetAllApprovedProductOutputData[]>;
  product?: GetApprovedProductOutputData; // on the product page
}
