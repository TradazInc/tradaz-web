"use client";

import { toaster } from "@/components/ui/toaster";
import {
  layoutTemplate,
  pageTemplates,
} from "@/components/puck/design1/template";
import { useBusiness } from "@/hooks/business";
import { useUpsertUIConfig } from "@/hooks/uiConfig";
import { puckConfigs } from "@/components/puck/design1/config";
import { Page } from "@/schema/enums";
import type { PuckData, StorefrontMetadata } from "@/schema/puck";
import type { GetUIConfigOutputData } from "@/schema/uiConfig";
import { errorToastOptions } from "@/utilities/errorToastOptions";
import { mergePage, splitPage } from "@/utilities/storePage";
import { NativeSelect } from "@chakra-ui/react";
import { Data, Puck } from "@puckeditor/core";
import { useRef, useState } from "react";
import { EmotionIframe } from "./EmotionIframe";

// Page select options, in display order
const pageOptions: { value: Page; label: string }[] = [
  { value: Page.products, label: "Home" },
  { value: Page.product, label: "Product" },
  { value: Page.cart, label: "Cart" },
  { value: Page.checkout, label: "Checkout" },
  { value: Page.orders, label: "Orders" },
  { value: Page.order, label: "Order" },
  { value: Page.coupons, label: "Coupons" },
  { value: Page.signin, label: "Sign in" },
];

interface Props {
  businessId: string | undefined;
  uiConfig: GetUIConfigOutputData;
}

export function PuckEditor({ businessId, uiConfig }: Props) {
  const { trigger, isMutating } = useUpsertUIConfig(businessId);
  const { data: business } = useBusiness(businessId);

  const [page, setPage] = useState(Page.products);
  const [layout, setLayout] = useState(uiConfig?.layout);
  const [pages, setPages] = useState<Partial<Record<Page, PuckData>>>(() =>
    Object.fromEntries(
      uiConfig?.pages.map(({ page, data }) => [page, data]) ?? [],
    ),
  );
  const unpublished = useRef<Data | null>(null); // a ref, so edits don't re-render the editor

  // Business details read by header components (e.g. the logo) via `puck.metadata`
  const metadata: StorefrontMetadata = {
    business: business
      ? { id: business.id, name: business.name, logo: business.logo }
      : undefined,
  };

  const publish = async (data: Data) => {
    const input = splitPage(data);
    const promise = toaster.promise(trigger({ key: page, data: input }), {
      loading: {
        title: "Publishing page...",
        description: "Please wait",
      },
      success: {
        title: "Page published",
        description: "Header and footer changes apply to all pages",
      },
      error: errorToastOptions,
    });
    if (!promise) return false;
    try {
      await promise.unwrap();
    } catch {
      return false; // Error displayed by toaster
    }

    setLayout(input.layout);
    setPages((pages) => ({ ...pages, [page]: input.page }));
    if (unpublished.current === data) unpublished.current = null; // unless edited while publishing
    return true;
  };

  // Publishes the current page's edits, then opens the next page. Stays on the page if that fails
  const handlePageChange = async (nextPage: Page) => {
    while (unpublished.current) {
      if (!(await publish(unpublished.current))) return;
    }
    setPage(nextPage);
  };

  return (
    <Puck
      key={page} // Puck only reads `data` on mount
      config={puckConfigs[page]}
      data={mergePage(
        layout ?? layoutTemplate,
        pages[page] ?? pageTemplates[page],
      )}
      metadata={metadata}
      onChange={(data) => {
        unpublished.current = data;
      }}
      onPublish={publish}
      overrides={{
        // Render Emotion styles into the preview iframe; Puck can't mirror them in production.
        iframe: EmotionIframe,
        headerActions: ({ children }) => (
          <>
            <NativeSelect.Root size="sm" width="36" disabled={isMutating}>
              <NativeSelect.Field
                aria-label="Page"
                value={page}
                onChange={(e) => handlePageChange(e.target.value as Page)}
              >
                {pageOptions.map(({ value, label }) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </NativeSelect.Field>
              <NativeSelect.Indicator />
            </NativeSelect.Root>
            {children}
          </>
        ),
      }}
    />
  );
}
