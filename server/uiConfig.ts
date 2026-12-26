import { apiClient, apiConfig } from "@/lib/apiClient";
import type { Page } from "@/schema/enums";
import { scopeHeaders } from "@/utilities/scopeHeaders";
import { BetterFetchError } from "@better-fetch/fetch";
import { notFound } from "next/navigation";

export async function getUIConfig(organizationId: string | undefined) {
  return apiClient("@get/api/ui-configs", {
    headers: scopeHeaders(organizationId),
    ...apiConfig,
  });
}

export async function getStorePage(slug: string, key: Page) {
  try {
    return await apiClient("@get/api/ui-configs/:slug/pages/:key", {
      params: { slug, key },
      ...apiConfig,
    });
  } catch (e) {
    if (e instanceof BetterFetchError && e.status === 404) notFound(); // no such business
    throw e;
  }
}
